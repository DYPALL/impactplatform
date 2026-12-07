import type { ActionPlanStep } from './action-plan';

/** Custom steps use the same persisted fields and export model as recommendations. */
export function createCustomActionStep(code: string, indicator: string, action: string): ActionPlanStep {
  const text = action.trim();
  if (!code.trim() || !indicator.trim() || !text) throw new Error('Choose an indicator and enter an action step.');
  return { id: `custom-${crypto.randomUUID()}`, code, indicator, action: text, what: text, how: '', start: '', due: '', who: '', resources: '', risk: '', progress: 'Not Started', notes: '', included: true };
}
