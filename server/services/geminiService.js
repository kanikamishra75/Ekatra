import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' });
/**
 * Phase 5: Verify that a product page matches the expected product.
 * Scrapes visible page data and asks Gemini to confirm before purchase.
 */
export async function verifyProduct(scrapedData, expectedProduct) {
  try {
    const prompt = `You are a purchase verification agent. A user wants to buy a product. 
Before completing the purchase, verify that the product page matches what was expected.

EXPECTED PRODUCT:
- Name: ${expectedProduct.name}
- Product ID: ${expectedProduct.productId}

SCRAPED FROM PRODUCT PAGE:
- Name: ${scrapedData.name}
- Price: ${scrapedData.price}
- Description: ${scrapedData.description || 'Not visible'}

Does the scraped product match the expected product? Consider name similarity, price reasonableness, and category match.

Respond in strict JSON format only:
{
  "verified": true/false,
  "confidence": 0-100,
  "reasoning": "brief explanation",
  "discrepancies": ["list of any differences found"]
}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return { verified: false, confidence: 0, reasoning: 'Could not parse Gemini response', discrepancies: [] };
    }

    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error('[GEMINI] Verification failed:', error.message);
    return { verified: false, confidence: 0, reasoning: `Gemini error: ${error.message}`, discrepancies: [] };
  }
}

/**
 * Phase 7: Parse a natural language shopping request into structured search parameters.
 */
export async function parseNaturalLanguage(userQuery) {
  try {
    const prompt = `You are a shopping search parser. Convert this natural language shopping request 
into structured search parameters. Available categories: Footwear, Clothing, Accessories.

User request: "${userQuery}"

Respond in strict JSON format only:
{
  "keywords": "search terms to match product names",
  "category": "Footwear|Clothing|Accessories|null",
  "maxBudget": number or null,
  "color": "color preference" or null,
  "gender": "male|female|unisex|null",
  "intent": "buy|search|compare"
}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return { keywords: userQuery, category: null, maxBudget: null, color: null, gender: null, intent: 'search' };
    }

    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error('[GEMINI] NLP parsing failed:', error.message);
    return { keywords: userQuery, category: null, maxBudget: null, color: null, gender: null, intent: 'search' };
  }
}

/**
 * Phase 8: Evaluate multiple product candidates and recommend the best one.
 */
export async function selectBestProduct(userQuery, candidates) {
  try {
    const productList = candidates.map((p, i) => 
      `[${i}] Name: ${p.name} | Price: ₹${p.sellers?.[0]?.price || 'N/A'} | Rating: ${p.sellers?.[0]?.rating || 'N/A'} | Stock: ${p.sellers?.[0]?.stock || 0} | Assured: ${p.sellers?.[0]?.isAssured || false}`
    ).join('\n');

    const prompt = `You are an AI shopping assistant. The user wants: "${userQuery}"

Here are the available product candidates:
${productList}

Evaluate each product based on relevance to the user's request, price value, ratings, stock availability, and trustworthiness (isAssured). 
Recommend the SINGLE best option.

Respond in strict JSON format only:
{
  "recommendedIndex": 0,
  "reasoning": "detailed explanation of why this product is best",
  "alternatives": [
    { "index": 1, "reason": "why this could be a runner-up" }
  ],
  "matchScore": 0-100
}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return { recommendedIndex: 0, reasoning: 'Default selection — could not parse AI response', alternatives: [], matchScore: 50 };
    }

    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error('[GEMINI] Product selection failed:', error.message);
    return { recommendedIndex: 0, reasoning: `Gemini error: ${error.message}`, alternatives: [], matchScore: 0 };
  }
}
