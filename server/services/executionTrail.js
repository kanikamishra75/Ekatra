const activeTrails = new Map();

export function createTrail(sessionId) {
  const trail = {
    sessionId,
    startedAt: new Date().toISOString(),
    steps: [],
    status: 'running'
  };
  activeTrails.set(sessionId, trail);
  return trail;
}

export function addStep(sessionId, { step, action, details = '', status = 'success', screenshot = null }) {
  const trail = activeTrails.get(sessionId);
  if (!trail) return null;

  const stepEntry = {
    stepNumber: trail.steps.length + 1,
    step,
    action,
    details,
    status,
    screenshot,
    timestamp: new Date().toISOString()
  };

  trail.steps.push(stepEntry);
  return stepEntry;
}

export function completeTrail(sessionId, status = 'success') {
  const trail = activeTrails.get(sessionId);
  if (!trail) return null;

  trail.status = status;
  trail.completedAt = new Date().toISOString();
  return trail;
}

export function getTrail(sessionId) {
  return activeTrails.get(sessionId) || null;
}

export function getAllTrails() {
  return Array.from(activeTrails.values()).sort(
    (a, b) => new Date(b.startedAt) - new Date(a.startedAt)
  );
}

export function clearOldTrails(maxAgeMs = 3600000) {
  const now = Date.now();
  for (const [id, trail] of activeTrails) {
    const age = now - new Date(trail.startedAt).getTime();
    if (age > maxAgeMs) activeTrails.delete(id);
  }
}
