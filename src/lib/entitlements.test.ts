import { describe, expect, it } from 'vitest'
import { getEntitlements } from './entitlements'

describe('getEntitlements', () => {
  const now = new Date('2026-12-14T12:00:00.000Z')

  it('keeps existing features available on Free', () => {
    const result = getEntitlements(null, now)

    expect(result.plan).toBe('free')
    expect(result.features.weeklyPlanning).toBe(true)
    expect(result.features.basicAnalytics).toBe(true)
    expect(result.features.focusRooms).toBe(false)
  })

  it('grants Pro features only until the stored expiry', () => {
    const result = getEntitlements({
      plan: 'pro',
      pro_expires_at: '2026-12-15T12:00:00.000Z',
    }, now)

    expect(result.isPro).toBe(true)
    expect(result.features.focusRooms).toBe(true)
  })

  it.each([
    { plan: 'pro', pro_expires_at: '2026-12-14T12:00:00.000Z' },
    { plan: 'pro', pro_expires_at: null },
    { plan: 'free', pro_expires_at: '2027-01-01T00:00:00.000Z' },
  ])('does not grant Pro for expired or invalid subscriptions: $plan', subscription => {
    const result = getEntitlements(subscription, now)

    expect(result.isPro).toBe(false)
    expect(result.features.advancedAnalytics).toBe(false)
  })
})
