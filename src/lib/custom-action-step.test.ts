import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';
import { createCustomActionStep } from './custom-action-step';
import { actionPlanExportPages } from './action-plan-export';

describe('Custom action steps', () => {
  it('adds an included custom step under its selected indicator and exports its text', () => {
    const step = createCustomActionStep('1.6', '1.6 Accessibility and participation conditions', '  Arrange an accessible youth meeting  ');
    assert.equal(step.included, true);
    assert.equal(step.code, '1.6');
    assert.equal(step.what, 'Arrange an accessible youth meeting');
    const page = actionPlanExportPages([step])[0];
    assert.equal(page?.indicator, '1.6 Accessibility and participation conditions');
    assert.equal(page?.action, 'Arrange an accessible youth meeting');
  });
  it('keeps separate custom steps with identical wording independently editable', () => {
    assert.notEqual(createCustomActionStep('1.6', '1.6 Accessibility', 'Meet').id, createCustomActionStep('1.6', '1.6 Accessibility', 'Meet').id);
  });
  it('rejects an empty action step', () => {
    assert.throws(() => createCustomActionStep('1.6', '1.6 Accessibility', '   '));
  });
});
