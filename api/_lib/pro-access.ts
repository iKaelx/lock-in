import { createClient } from '@supabase/supabase-js'
import { getEntitlements } from '../../src/lib/entitlements.js'

type ApiRequest = {
  headers: {
    authorization?: string | string[]
  }
}

export class ApiAuthorizationError extends Error {
  readonly status: 401 | 403

  constructor(
    status: 401 | 403,
    message: string,
  ) {
    super(message)
    this.name = 'ApiAuthorizationError'
    this.status = status
  }
}

function requiredEnvironmentVariable(name: string) {
  const value = process.env[name]
  if (!value) throw new Error(`Missing required environment variable: ${name}`)
  return value
}

function getBearerToken(request: ApiRequest) {
  const authorization = Array.isArray(request.headers.authorization)
    ? request.headers.authorization[0]
    : request.headers.authorization
  const match = authorization?.match(/^Bearer\s+(\S+)$/i)
  if (!match) throw new ApiAuthorizationError(401, 'Sign in to continue.')
  return match[1]
}

export async function requirePro(request: ApiRequest) {
  const token = getBearerToken(request)
  const supabaseUrl = requiredEnvironmentVariable('SUPABASE_URL')
  const publishableKey = requiredEnvironmentVariable('SUPABASE_PUBLISHABLE_KEY')
  const serviceRoleKey = requiredEnvironmentVariable('SUPABASE_SERVICE_ROLE_KEY')

  const authClient = createClient(supabaseUrl, publishableKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
  const { data: { user }, error: authError } = await authClient.auth.getUser(token)
  if (authError || !user) throw new ApiAuthorizationError(401, 'Your session is invalid or has expired.')

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
  const { data: subscription, error: subscriptionError } = await adminClient
    .from('user_subscriptions')
    .select('plan,pro_expires_at')
    .eq('user_id', user.id)
    .maybeSingle()
  if (subscriptionError) throw subscriptionError

  const entitlements = getEntitlements(subscription)
  if (!entitlements.isPro) throw new ApiAuthorizationError(403, 'An active Pro pass is required.')

  return { user, entitlements }
}
