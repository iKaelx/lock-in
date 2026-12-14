import { planFeatures, type PlanFeature } from '../config/plans.js'

export type Subscription = {
  plan: string
  pro_expires_at: string | null
}

export type Entitlements = {
  plan: 'free' | 'pro'
  isPro: boolean
  proExpiresAt: string | null
  features: Record<PlanFeature, boolean>
}

export function getEntitlements(
  subscription: Subscription | null | undefined,
  now = new Date(),
): Entitlements {
  const proExpiresAt = subscription?.pro_expires_at ?? null
  const expiry = proExpiresAt ? new Date(proExpiresAt) : null
  const isPro = subscription?.plan === 'pro'
    && expiry !== null
    && Number.isFinite(expiry.getTime())
    && expiry > now
  const plan = isPro ? 'pro' : 'free'

  return {
    plan,
    isPro,
    proExpiresAt,
    features: Object.fromEntries(
      Object.entries(planFeatures).map(([feature, availability]) => [
        feature,
        availability[plan],
      ]),
    ) as Record<PlanFeature, boolean>,
  }
}
