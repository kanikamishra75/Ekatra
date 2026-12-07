import { chromium } from 'playwright';
import { verifyProduct } from './geminiService.js';
import { createTrail, addStep, completeTrail } from './executionTrail.js';

const STYLISHH_BASE_URL = 'http://localhost:5173';

export async function purchaseFlow(productId, productName) {
  let browser;
  const sessionId = `session-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const trail = createTrail(sessionId);

  try {
    addStep(sessionId, { step: 'Launch Browser', action: 'Opening Chromium instance', details: 'headless: false, slowMo: 800ms' });
    browser = await chromium.launch({ headless: false, slowMo: 800 });
    const context = await browser.newContext();
    const page = await context.newPage();

    addStep(sessionId, { step: 'Navigate to Store', action: `Going to ${STYLISHH_BASE_URL}` });
    await page.goto(STYLISHH_BASE_URL, { waitUntil: 'networkidle' });
    addStep(sessionId, { step: 'Store Loaded', action: 'Stylishh homepage rendered' });

    addStep(sessionId, { step: 'Login', action: 'Clicking Login button' });
    const loginBtn = page.locator('button', { hasText: 'Login' });
    await loginBtn.waitFor({ state: 'visible' });
    await loginBtn.click();

    await page.waitForFunction(() => {
      return localStorage.getItem('stylishh_isLoggedIn') === 'true';
    }, { timeout: 5000 });
    addStep(sessionId, { step: 'Login Confirmed', action: 'localStorage verified', status: 'success' });

    const productUrl = `${STYLISHH_BASE_URL}/product/${productId}`;
    addStep(sessionId, { step: 'Navigate to Product', action: `Going to ${productUrl}` });
    await page.goto(productUrl, { waitUntil: 'networkidle' });
    addStep(sessionId, { step: 'Product Page Loaded', action: `Product: ${productName}` });

    addStep(sessionId, { step: 'Scrape Product', action: 'Extracting page data for AI verification' });
    const scrapedData = await page.evaluate(() => {
      const nameEl = document.querySelector('h1');
      const priceEl = document.querySelector('.ai-target-buy-now-btn')?.closest('div')?.querySelector('span');
      const descEl = document.querySelector('p.text-gray-500');
      return {
        name: nameEl?.textContent?.trim() || '',
        price: priceEl?.textContent?.trim() || '',
        description: descEl?.textContent?.trim() || ''
      };
    });

    addStep(sessionId, { step: 'AI Verification', action: 'Sending data to Gemini for product verification' });
    const verification = await verifyProduct(scrapedData, { name: productName, productId });
    addStep(sessionId, {
      step: 'AI Verification Result',
      action: `verified: ${verification.verified}, confidence: ${verification.confidence}%`,
      details: verification.reasoning,
      status: verification.verified ? 'success' : 'warning'
    });

    if (!verification.verified) {
      const reason = verification.discrepancies?.length
        ? `Discrepancies: ${verification.discrepancies.join(', ')}`
        : verification.reasoning;
      addStep(sessionId, { step: 'ABORT', action: 'Product verification failed', details: reason, status: 'error' });
      completeTrail(sessionId, 'aborted');
      return { success: false, message: `AI verification failed (confidence: ${verification.confidence}%). ${reason}`, verification, trail };
    }

    addStep(sessionId, { step: 'Click BUY NOW', action: 'AI approved — clicking Buy Now button' });
    const buyBtn = page.locator('.ai-target-buy-now-btn');
    await buyBtn.waitFor({ state: 'visible' });
    const isDisabled = await buyBtn.getAttribute('disabled');
    if (isDisabled !== null) {
      throw new Error('BUY NOW button is still disabled — login state was lost.');
    }
    await buyBtn.click();
    addStep(sessionId, { step: 'BUY NOW Clicked', action: 'Navigating to order confirmation' });

    console.log('[AGENT] Waiting for Confirm Order page...');
    await page.waitForURL('**/confirm-order', { timeout: 10000 });
    addStep(sessionId, { step: 'Confirm Page', action: 'Order confirmation page loaded' });

    addStep(sessionId, { step: 'Confirm Order', action: 'Clicking Confirm Order button' });
    const confirmBtn = page.locator('button', { hasText: 'Confirm Order' });
    await confirmBtn.waitFor({ state: 'visible' });
    await confirmBtn.click();

    console.log('[AGENT] Waiting for success page and extracting booking code...');
    await page.waitForURL('**/order-summary/**', { timeout: 10000 });
    addStep(sessionId, { step: 'Order Summary', action: 'Order summary page loaded' });

    const bookingElement = page.locator('#order-code');
    await bookingElement.waitFor({ state: 'visible', timeout: 10000 });
    const rawBookingCode = await bookingElement.textContent();
    const bookingCode = rawBookingCode?.trim();

    if (!bookingCode) {
      throw new Error('Booking code element found, but it was empty.');
    }

    addStep(sessionId, { step: 'Booking Code', action: `Extracted: ${bookingCode}`, status: 'success' });
    completeTrail(sessionId, 'success');

    console.log(`[AGENT] Successfully extracted booking code: ${bookingCode}`);
    return { success: true, bookingCode, verification, trail };
  } catch (error) {
    addStep(sessionId, { step: 'Error', action: error.message, status: 'error' });
    completeTrail(sessionId, 'failed');
    console.error('[AGENT] Automation failed:', error.message);
    return { success: false, message: `Automation failed: ${error.message}`, trail };
  } finally {
    if (browser) {
      console.log('[AGENT] Closing browser.');
      await browser.close();
    }
  }
}