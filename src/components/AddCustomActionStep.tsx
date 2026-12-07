import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { createCustomActionStep } from '@/lib/custom-action-step';
import type { ActionPlanStep } from '@/lib/action-plan';

export function AddCustomActionStep({ indicators, initialCode, onAdd }: { indicators: { code: string; title: string }[]; initialCode?: string; onAdd: (step: ActionPlanStep) => void }) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [action, setAction] = useState('');
  const selected = indicators.find(item => item.code === code);
  return <Dialog open={open} onOpenChange={setOpen}>
    <Button variant="outline" onClick={() => { setCode(initialCode || indicators[0]?.code || ''); setAction(''); setOpen(true); }} className="rounded-full"><Plus size={16} /> Add a custom action step</Button>
    <DialogContent className="max-w-[calc(100%-2rem)] sm:max-w-lg">
      <DialogHeader><DialogTitle>Add a custom action step</DialogTitle><DialogDescription>Choose an indicator for your action step.</DialogDescription></DialogHeader>
      <form onSubmit={e => { e.preventDefault(); if (!selected || !action.trim()) return; onAdd(createCustomActionStep(selected.code, `${selected.code} ${selected.title}`, action)); setOpen(false); }} className="space-y-5">
        <label className="block text-sm font-semibold text-foreground">Indicator<select required value={code} onChange={e => setCode(e.target.value)} className="mt-2 w-full rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground">{indicators.map(item => <option key={item.code} value={item.code}>{item.code} {item.title}</option>)}</select></label>
        <label className="block text-sm font-semibold text-foreground">Action step<textarea required maxLength={120} value={action} onChange={e => setAction(e.target.value)} className="mt-2 min-h-24 w-full rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" /></label>
        <DialogFooter><Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button type="submit" disabled={!selected || !action.trim()}><Plus size={16} /> Add action step</Button></DialogFooter>
      </form>
    </DialogContent>
  </Dialog>;
}
