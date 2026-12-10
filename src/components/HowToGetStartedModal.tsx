import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { TutorialVideo } from "@/components/TutorialVideo";
import { ASSESSMENT_TUTORIALS, tutorialStepIndex } from "@/lib/tutorials";

export function HowToGetStartedModal({
  open,
  onOpenChange,
  initialStep = 0,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialStep?: number;
}) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [step, setStep] = useState(() => tutorialStepIndex(initialStep));
  const contentRef = useRef<HTMLDivElement>(null);
  const tutorial = ASSESSMENT_TUTORIALS[step];
  const isLast = step === ASSESSMENT_TUTORIALS.length - 1;

  useEffect(() => {
    if (open) setStep(tutorialStepIndex(initialStep));
  }, [open, initialStep]);

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [step]);

  if (!tutorial) return null;
  const paragraphs = user ? tutorial.paragraphsSignedIn ?? tutorial.paragraphs : tutorial.paragraphs;

  const next = () => {
    if (isLast) {
      onOpenChange(false);
      void navigate({ to: "/start-assessing" });
    } else {
      setStep((current) => tutorialStepIndex(current + 1));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="z-[110] flex max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-[1200px] flex-col gap-0 overflow-hidden rounded-lg p-0">
        <header className="shrink-0 border-b border-border px-5 py-5 pr-12 sm:px-7">
          <DialogTitle className="text-xl tracking-normal text-primary">How to get started</DialogTitle>
          <DialogDescription className="mt-2">From self-assessment to action in 4 steps</DialogDescription>
        </header>

        <div ref={contentRef} className="min-h-0 overflow-y-auto">
          <div className="grid items-start lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
            <div className={`min-w-0 p-4 sm:p-7 lg:sticky lg:top-0 ${tutorial.tone}`}>
              <TutorialVideo key={tutorial.id} src={tutorial.src} title={tutorial.title} poster={tutorial.poster} />
            </div>
            <section className="min-w-0 px-5 py-6 sm:px-7" aria-labelledby="tutorial-step-title">
              <p className="text-xs font-semibold uppercase text-muted-foreground">Step {step + 1} of {ASSESSMENT_TUTORIALS.length}</p>
              <h2 id="tutorial-step-title" className="mt-3 text-2xl font-semibold text-primary">{tutorial.title}</h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          </div>
        </div>

        <footer className="shrink-0 border-t border-border bg-background px-5 py-4 sm:px-7">
          <nav aria-label="Tutorial steps" className="mb-4 flex gap-2">
            {ASSESSMENT_TUTORIALS.map((item, index) => (
              <Button key={item.id} variant={step === index ? "default" : "outline"} size="sm" className="h-9 flex-1 rounded-full px-2" aria-label={`Step ${index + 1}: ${item.title}`} aria-current={step === index ? "step" : undefined} onClick={() => setStep(index)}>
                {index + 1}
              </Button>
            ))}
          </nav>
          <div className="flex items-center justify-between gap-3">
            <Button variant="outline" className="rounded-full" disabled={step === 0} onClick={() => setStep((current) => tutorialStepIndex(current - 1))}><ArrowLeft />Back</Button>
            <Button className="rounded-full" onClick={next}>{isLast ? "Start your assessment" : "Next"}<ArrowRight /></Button>
          </div>
        </footer>
      </DialogContent>
    </Dialog>
  );
}

export default HowToGetStartedModal;
