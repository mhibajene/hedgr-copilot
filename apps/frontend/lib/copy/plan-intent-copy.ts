export const PLAN_INTENT_COPY = {
  title: 'Planning read',
  change: 'Change',
  changeAccessibleName: 'Change what this portion is meant to support',
  question: 'What is this portion meant to support?',
  answers: {
    reserve: 'Something unexpected',
    purchase: 'A planned purchase',
    skip: 'Skip for now',
  },
  labels: {
    reserve: 'Reserve',
    purchase: 'Reserve',
  },
  sentences: {
    reserve: 'For something unexpected.',
    purchase: "For something you're planning to buy.",
  },
  why: {
    reserve: "Reserve: you'd keep this in view for something unexpected.",
    purchase: "Reserve: you'd keep this in view for something you're planning to buy.",
  },
  limits: 'A planning view, not money set aside.',
  skipped: 'This portion could be for something unexpected or a planned purchase. A planning view, not money set aside.',
  confirmation: (choice: string) => `You said this portion is meant to support ${choice}. A planning view, not money set aside.`,
} as const;
