import photo1 from "@/assets/step-1.webp.asset.json";
import photo2 from "@/assets/step-2.webp.asset.json";
import photo3 from "@/assets/step-3.webp.asset.json";
import photo4 from "@/assets/step-4.webp.asset.json";
import poster1 from "@/assets/tutorial-1-poster.webp.asset.json";
import poster2 from "@/assets/tutorial-2-poster.webp.asset.json";
import poster3 from "@/assets/tutorial-3-poster.webp.asset.json";
import poster4 from "@/assets/tutorial-4-poster.webp.asset.json";
import tutorial1 from "@/assets/tutorial-1-stream.mp4.asset.json";
import tutorial2 from "@/assets/tutorial-2-stream.mp4.asset.json";
import tutorial3 from "@/assets/tutorial-3-stream.mp4.asset.json";
import tutorial4 from "@/assets/tutorial-4-stream.mp4.asset.json";

/** Existing optional placements are separate from the four getting-started tutorials. */
export const TUTORIALS: Record<"resources" | "actionPlan", { title: string; src: string | null }> = {
  resources: { title: "Resource Hub video tutorial", src: null },
  actionPlan: { title: "Action Plan video tutorial", src: null },
};

export type AssessmentTutorial = {
  id: string;
  title: string;
  body: string;
  bodySignedIn?: string;
  paragraphs: string[];
  paragraphsSignedIn?: string[];
  /** Photo shown on the Home step card. */
  image: string;
  /** Frame taken from this step's own video, used only as the player's poster. */
  poster: string;
  tone: string;
  src: string | null;
};

/** Approved videos follow the same order as the Home cards and shared guide. */
export const ASSESSMENT_TUTORIALS: AssessmentTutorial[] = [
  {
    id: "get-started",
    title: "Get started",
    body: "Start your free assessment with no account needed. Explore the four assessment areas and choose the one you want to begin with.",
    paragraphs: [
      "From the homepage, click “Start your free assessment.” No account is needed. You go straight into the tool, which offers four areas of assessment for your council.",
      "Next, choose the one you want to begin with.",
    ],
    image: photo1.url,
    poster: poster1.url,
    tone: "steps-purple",
    src: tutorial1.url,
  },
  {
    id: "questionnaire",
    title: "Complete the questionnaire",
    body: "Reflect on your own or as a team using criteria questions and scale questions. Each area takes 15–30 minutes, and you can pause and save anytime.",
    paragraphs: [
      "Once you’ve chosen your area of assessment, complete the questionnaire on your own, or as a team.",
      "Criteria questions break a broader topic into specific criteria. Assess each criterion separately by choosing YES, NO, or Not applicable.",
      "Scale questions measure the extent to which your LYC applies a practice. Move the slider to the level that best reflects your current reality: Not at all, Partially, Mostly, or Fully.",
      "Each area takes around fifteen to thirty minutes to complete, and you can pause and save at any moment and come back later.",
    ],
    image: photo2.url,
    poster: poster2.url,
    tone: "steps-teal",
    src: tutorial2.url,
  },
  {
    id: "analysis",
    title: "Review your analysis",
    body: "See your council’s strengths and gaps on a visual scoreboard. Log in for free to unlock reflection questions, tailored recommendations and saved results.",
    bodySignedIn: "See your council’s strengths and gaps, reflection questions and tailored recommendations. Your results are saved in My Assessments to revisit anytime.",
    paragraphs: [
      "Once you complete the questionnaire, you’ll see a visual scoreboard highlighting your council’s strengths and gaps.",
      "To view the full analysis, simply log in. Creating an account is completely free. Logging in unlocks personalized feedback with reflection questions and tailored recommendations.",
      "All of your results are automatically saved in “My Assessments,” so you can come back to them anytime.",
    ],
    paragraphsSignedIn: [
      "Once you complete the questionnaire, you’ll see a visual scoreboard highlighting your council’s strengths and gaps, alongside personalized feedback with reflection questions and tailored recommendations.",
      "All of your results are automatically saved in “My Assessments,” so you can come back to them anytime.",
    ],
    image: photo3.url,
    poster: poster3.url,
    tone: "steps-orange",
    src: tutorial3.url,
  },
  {
    id: "action-plan",
    title: "Build your action plan",
    body: "Select up to three action steps per question and make the plan your own with people, deadlines and resources. Save your progress and export a PDF for your team.",
    paragraphs: [
      "As you go through your analysis, select up to three action steps for each question. Every step you choose is automatically added to your action plan.",
      "From there, make the plan your own. Decide which steps to keep, and for each one, define what to do, who to involve, by when, what resources you’ll need, and how to measure your results.",
      "When you’re happy with your plan, save your progress and export it as a PDF to share with your team.",
    ],
    image: photo4.url,
    poster: poster4.url,
    tone: "steps-blue",
    src: tutorial4.url,
  },
];

export function tutorialStepIndex(index: number): number {
  return Number.isFinite(index)
    ? Math.max(0, Math.min(ASSESSMENT_TUTORIALS.length - 1, Math.trunc(index)))
    : 0;
}
