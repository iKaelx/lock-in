export const planFeatures = {
  weeklyPlanning: { free: true, pro: true },
  subjectsTasksAndExams: { free: true, pro: true },
  calendarAndNotes: { free: true, pro: true },
  focusTimer: { free: true, pro: true },
  basicAnalytics: { free: true, pro: true },
  focusRooms: { free: false, pro: true },
  examMode: { free: false, pro: true },
  advancedAnalytics: { free: false, pro: true },
  streakShield: { free: false, pro: true },
} as const

export type PlanFeature = keyof typeof planFeatures

export const plans = {
  free: {
    id: 'free',
    name: 'Free',
    autoRenew: false,
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    autoRenew: false,
  },
} as const

export const proPasses = {
  pro_30d: {
    id: 'pro_30d',
    priceDzd: 300,
    durationDays: 30,
  },
  pro_365d: {
    id: 'pro_365d',
    priceDzd: 2000,
    durationDays: 365,
  },
} as const
