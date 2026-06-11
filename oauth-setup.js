import crypto from 'crypto'

const DEMO_USER = {
  id: 'demo-1',
  email: 'demo@automation.io',
  name: 'Demo User',
  password: 'Demo123!',
}

export const OAUTH_CLIENTS = {
  'sandbox-web': {
    clientId: 'sandbox-web',
    clientSecret: 'web-secret-demo',
    name: 'TestFlow Web App',
    grantTypes: ['authorization_code', 'refresh_token'],
    tokenType: 'jwt',
    redirectUris: [
      'http://localhost:5050/oauth/callback.html',
      'http://localhost:5050/oauth/lab.html',
    ],
    scopes: ['openid', 'profile', 'email', 'users:read'],
  },
  'sandbox-spa': {
    clientId: 'sandbox-spa',
    clientSecret: null,
    name: 'TestFlow SPA (PKCE)',
    grantTypes: ['authorization_code', 'refresh_token'],
    tokenType: 'opaque',
    redirectUris: [
      'http://localhost:5050/oauth/callback.html',
      'http://localhost:5050/oauth/lab.html',
    ],
    scopes: ['openid', 'profile', 'email'],
    pkceRequired: true,
  },
  'sandbox-service': {
    clientId: 'sandbox-service',
    clientSecret: 'service-secret-demo',
    name: 'TestFlow Service (M2M)',
    grantTypes: ['client_credentials'],
    tokenType: 'api_key',
    redirectUris: [],
    scopes: ['users:read', 'products:read'],
  },
  'sandbox-legacy': {
    clientId: 'sandbox-legacy',
    clientSecret: 'legacy-secret-demo',
    name: 'TestFlow Legacy (Password)',
    grantTypes: ['password', 'refresh_token'],
    tokenType: 'jwt',
    redirectUris: [],
    scopes: ['profile', 'email'],
  },
  'sandbox-mobile': {
    clientId: 'sandbox-mobile',
    clientSecret: 'mobile-secret-demo',
    name: 'TestFlow Mobile',
    grantTypes: ['authorization_code', 'refresh_token'],
    tokenType: 'opaque',
    redirectUris: [
      'http://localhost:5050/oauth/callback.html',
      'http://localhost:5050/mobile/oauth-callback.html',
    ],
    scopes: ['openid', 'profile', 'email'],
  },
}

const authCodes = new Map()
const tokens = new Map()
const refreshTokens = new Map()

function base64Url(data) {
  return Buffer.from(JSON.stringify(data)).toString('base64url')
}

function signPayload(header, payload) {
  const unsigned = `${base64Url(header)}.${base64Url(payload)}`
  const sig = crypto.createHmac('sha256', 'sandbox-oauth-secret').update(unsigned).digest('base64url')
  return `${unsigned}.${sig}`
}

export function createJwt(payload, expiresInSec = 3600) {
  const now = Math.floor(Date.now() / 1000)
  const header = { alg: 'HS256', typ: 'JWT' }
  const body = {
    ...payload,
    iss: 'http://localhost:5050/oauth/',
    aud: 'sandbox-api',
    iat: now,
    exp: now + expiresInSec,
  }
  return signPayload(header, body)
}

function createOpaqueToken(prefix = 'sandbox-at') {
  return `${prefix}-${crypto.randomBytes(24).toString('hex')}`
}

function createApiKey() {
  return `sandbox-api-key-${crypto.randomBytes(16).toString('hex')}`
}

function createRefreshToken() {
  return `sandbox-rt-${crypto.randomBytes(24).toString('hex')}`
}

function createAuthCode() {
  return `sandbox-ac-${crypto.randomBytes(16).toString('hex')}`
}

function oauthError(res, status, error, description) {
  return res.status(status).json({ error, error_description: description })
}

function getClient(clientId) {
  return OAUTH_CLIENTS[clientId] ?? null
}

function validateClientSecret(client, secret) {
  if (client.clientSecret === null) return true
  return client.clientSecret === secret
}

function parseScopes(scopeStr) {
  if (!scopeStr) return []
  return scopeStr.split(/\s+/).filter(Boolean)
}

function storeTokenRecord(accessToken, record) {
  tokens.set(accessToken, record)
}

export function resolveAuth(req) {
  const auth = req.headers.authorization
  if (auth?.startsWith('Bearer ')) {
    const token = auth.slice(7)
    const record = tokens.get(token)
    if (record && record.expiresAt > Date.now()) {
      return { method: 'bearer', tokenType: record.tokenType, record, token }
    }
    const jwtPayload = verifyJwt(token)
    if (jwtPayload) {
      return { method: 'bearer', tokenType: 'jwt', record: { user: jwtPayload, scopes: jwtPayload.scope?.split(' ') ?? [] }, token }
    }
  }

  const apiKey = req.headers['x-api-key']
  if (apiKey) {
    const record = tokens.get(apiKey)
    if (record && record.expiresAt > Date.now()) {
      return { method: 'api_key', tokenType: 'api_key', record, token: apiKey }
    }
  }

  if (auth?.startsWith('Basic ')) {
    const decoded = Buffer.from(auth.slice(6), 'base64').toString('utf8')
    const [email, password] = decoded.split(':')
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      return {
        method: 'basic',
        tokenType: 'basic',
        record: { user: { id: DEMO_USER.id, email: DEMO_USER.email, name: DEMO_USER.name }, scopes: ['profile'] },
        token: null,
      }
    }
  }

  return null
}

function verifyJwt(token) {
  const parts = token.split('.')
  if (parts.length !== 3) return null
  try {
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'))
    if (payload.exp && payload.exp * 1000 < Date.now()) return null
    const expected = signPayload(JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8')), payload)
    if (expected !== token) return null
    return payload
  } catch {
    return null
  }
}

function issueTokens(client, user, scopes) {
  const expiresIn = 3600
  const refresh = createRefreshToken()
  let accessToken
  let tokenTypeLabel

  if (client.tokenType === 'jwt') {
    accessToken = createJwt({
      sub: user.id,
      email: user.email,
      name: user.name,
      scope: scopes.join(' '),
      client_id: client.clientId,
    }, expiresIn)
    tokenTypeLabel = 'Bearer'
  } else if (client.tokenType === 'api_key') {
    accessToken = createApiKey()
    tokenTypeLabel = 'ApiKey'
  } else {
    accessToken = createOpaqueToken()
    tokenTypeLabel = 'Bearer'
  }

  const record = {
    tokenType: client.tokenType,
    user,
    scopes,
    clientId: client.clientId,
    expiresAt: Date.now() + expiresIn * 1000,
  }
  storeTokenRecord(accessToken, record)
  refreshTokens.set(refresh, { accessToken, clientId: client.clientId, user, scopes, tokenType: client.tokenType })

  const response = {
    access_token: accessToken,
    token_type: tokenTypeLabel,
    expires_in: expiresIn,
    refresh_token: refresh,
    scope: scopes.join(' '),
  }

  if (client.tokenType === 'jwt') {
    response.id_token = createJwt({
      sub: user.id,
      email: user.email,
      name: user.name,
      nonce: crypto.randomBytes(8).toString('hex'),
    }, expiresIn)
  }

  if (client.tokenType === 'api_key') {
    response.token_format = 'api_key'
    response.usage = 'Send as X-API-Key header or Authorization: Bearer <key>'
  }

  return response
}

export function getOAuthMeta() {
  return {
    issuer: 'http://localhost:5050/oauth/',
    authorizationEndpoint: 'http://localhost:5050/oauth/authorize',
    tokenEndpoint: 'http://localhost:5050/oauth/token',
    userinfoEndpoint: 'http://localhost:5050/api/oauth/userinfo',
    introspectEndpoint: 'http://localhost:5050/api/oauth/introspect',
    protectedResource: 'http://localhost:5050/api/oauth/protected',
    demoUser: { email: DEMO_USER.email, password: DEMO_USER.password },
    tokenTypes: ['jwt', 'opaque', 'api_key', 'basic'],
    grantTypes: ['authorization_code', 'client_credentials', 'refresh_token', 'password'],
    clients: Object.values(OAUTH_CLIENTS).map((c) => ({
      clientId: c.clientId,
      name: c.name,
      grantTypes: c.grantTypes,
      tokenType: c.tokenType,
      pkceRequired: !!c.pkceRequired,
      redirectUris: c.redirectUris,
      scopes: c.scopes,
      hasSecret: c.clientSecret !== null,
    })),
  }
}

export function handleAuthorize(req, res) {
  const {
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: responseType,
    scope,
    state,
    code_challenge: codeChallenge,
    code_challenge_method: codeChallengeMethod,
    approved,
  } = req.query

  if (responseType !== 'code') {
    return oauthError(res, 400, 'unsupported_response_type', 'Only response_type=code is supported')
  }

  const client = getClient(clientId)
  if (!client) return oauthError(res, 400, 'invalid_client', 'Unknown client_id')
  if (!client.grantTypes.includes('authorization_code')) {
    return oauthError(res, 400, 'unauthorized_client', 'Client not allowed for authorization_code')
  }
  if (!redirectUri || !client.redirectUris.includes(redirectUri)) {
    return oauthError(res, 400, 'invalid_redirect_uri', 'redirect_uri not registered for this client')
  }
  if (client.pkceRequired && !codeChallenge) {
    return oauthError(res, 400, 'invalid_request', 'PKCE code_challenge required for this client')
  }

  if (approved !== '1') {
    const consent = new URL('http://localhost:5050/oauth/authorize.html')
    for (const [key, value] of Object.entries(req.query)) {
      if (value) consent.searchParams.set(key, value)
    }
    return res.redirect(consent.toString())
  }

  const scopes = parseScopes(scope).length ? parseScopes(scope) : client.scopes
  const code = createAuthCode()
  authCodes.set(code, {
    clientId,
    redirectUri,
    scopes,
    user: { id: DEMO_USER.id, email: DEMO_USER.email, name: DEMO_USER.name },
    codeChallenge: codeChallenge ?? null,
    codeChallengeMethod: codeChallengeMethod ?? 'S256',
    expiresAt: Date.now() + 5 * 60 * 1000,
  })

  const url = new URL(redirectUri)
  url.searchParams.set('code', code)
  if (state) url.searchParams.set('state', state)
  res.redirect(url.toString())
}

export function handleToken(req, res) {
  const body = req.body ?? {}
  const grantType = body.grant_type

  if (grantType === 'authorization_code') {
    const { code, redirect_uri: redirectUri, client_id: clientId, client_secret: clientSecret, code_verifier: codeVerifier } = body
    const client = getClient(clientId)
    if (!client) return oauthError(res, 401, 'invalid_client', 'Unknown client_id')
    if (!validateClientSecret(client, clientSecret)) return oauthError(res, 401, 'invalid_client', 'Invalid client_secret')

    const authCode = authCodes.get(code)
    if (!authCode) return oauthError(res, 400, 'invalid_grant', 'Invalid or expired authorization code')
    if (authCode.expiresAt < Date.now()) {
      authCodes.delete(code)
      return oauthError(res, 400, 'invalid_grant', 'Authorization code expired')
    }
    if (authCode.clientId !== clientId) return oauthError(res, 400, 'invalid_grant', 'Code was issued to another client')
    if (redirectUri && authCode.redirectUri !== redirectUri) {
      return oauthError(res, 400, 'invalid_grant', 'redirect_uri mismatch')
    }

    if (authCode.codeChallenge) {
      if (!codeVerifier) return oauthError(res, 400, 'invalid_grant', 'code_verifier required (PKCE)')
      const hash = crypto.createHash('sha256').update(codeVerifier).digest('base64url')
      if (hash !== authCode.codeChallenge) {
        return oauthError(res, 400, 'invalid_grant', 'PKCE code_verifier mismatch')
      }
    }

    authCodes.delete(code)
    return res.json(issueTokens(client, authCode.user, authCode.scopes))
  }

  if (grantType === 'client_credentials') {
    const { client_id: clientId, client_secret: clientSecret, scope } = body
    const client = getClient(clientId)
    if (!client) return oauthError(res, 401, 'invalid_client', 'Unknown client_id')
    if (!validateClientSecret(client, clientSecret)) return oauthError(res, 401, 'invalid_client', 'Invalid client_secret')
    if (!client.grantTypes.includes('client_credentials')) {
      return oauthError(res, 400, 'unauthorized_client', 'Client not allowed for client_credentials')
    }
    const scopes = parseScopes(scope).length ? parseScopes(scope) : client.scopes
    const serviceUser = { id: 'service-1', email: 'service@testflow.io', name: 'Service Account' }
    return res.json(issueTokens(client, serviceUser, scopes))
  }

  if (grantType === 'refresh_token') {
    const { refresh_token: refreshToken, client_id: clientId, client_secret: clientSecret } = body
    const client = getClient(clientId)
    if (!client) return oauthError(res, 401, 'invalid_client', 'Unknown client_id')
    if (!validateClientSecret(client, clientSecret)) return oauthError(res, 401, 'invalid_client', 'Invalid client_secret')

    const stored = refreshTokens.get(refreshToken)
    if (!stored) return oauthError(res, 400, 'invalid_grant', 'Invalid refresh_token')
    if (stored.clientId !== clientId) return oauthError(res, 400, 'invalid_grant', 'Refresh token issued to another client')

    refreshTokens.delete(refreshToken)
    tokens.delete(stored.accessToken)
    return res.json(issueTokens(client, stored.user, stored.scopes))
  }

  if (grantType === 'password') {
    const { username, password, client_id: clientId, client_secret: clientSecret, scope } = body
    const client = getClient(clientId)
    if (!client) return oauthError(res, 401, 'invalid_client', 'Unknown client_id')
    if (!validateClientSecret(client, clientSecret)) return oauthError(res, 401, 'invalid_client', 'Invalid client_secret')
    if (!client.grantTypes.includes('password')) {
      return oauthError(res, 400, 'unauthorized_client', 'Client not allowed for password grant')
    }
    if (username !== DEMO_USER.email || password !== DEMO_USER.password) {
      return oauthError(res, 401, 'invalid_grant', 'Invalid username or password')
    }
    const scopes = parseScopes(scope).length ? parseScopes(scope) : client.scopes
    return res.json(issueTokens(client, { id: DEMO_USER.id, email: DEMO_USER.email, name: DEMO_USER.name }, scopes))
  }

  return oauthError(res, 400, 'unsupported_grant_type', `Grant type "${grantType}" is not supported`)
}

export function handleIntrospect(req, res) {
  const { token } = req.body ?? {}
  if (!token) return res.json({ active: false })

  const record = tokens.get(token)
  if (record && record.expiresAt > Date.now()) {
    return res.json({
      active: true,
      token_type: record.tokenType,
      client_id: record.clientId,
      sub: record.user?.id,
      scope: record.scopes?.join(' '),
      exp: Math.floor(record.expiresAt / 1000),
    })
  }

  const jwtPayload = verifyJwt(token)
  if (jwtPayload) {
    return res.json({
      active: true,
      token_type: 'jwt',
      sub: jwtPayload.sub,
      scope: jwtPayload.scope,
      exp: jwtPayload.exp,
    })
  }

  res.json({ active: false })
}

export function handleUserinfo(req, res) {
  const auth = resolveAuth(req)
  if (!auth) {
    return res.status(401).json({ error: { message: 'Unauthorized', statusCode: 401 } })
  }
  const user = auth.record.user
  res.json({
    sub: user.id,
    email: user.email,
    name: user.name,
    auth_method: auth.method,
    token_type: auth.tokenType,
  })
}

export function handleProtected(req, res) {
  const auth = resolveAuth(req)
  if (!auth) {
    return res.status(401).json({
      error: {
        message: 'Unauthorized — use Bearer JWT/opaque, X-API-Key, or Basic auth',
        statusCode: 401,
      },
      accepted: [
        'Authorization: Bearer <jwt|opaque|api_key>',
        'X-API-Key: <api_key>',
        'Authorization: Basic <base64(email:password)>',
      ],
    })
  }
  res.json({
    message: 'Protected resource accessed successfully',
    auth: {
      method: auth.method,
      tokenType: auth.tokenType,
    },
    user: auth.record.user,
    scopes: auth.record.scopes ?? [],
    data: { secret: 'sandbox-oauth-protected-value', timestamp: new Date().toISOString() },
  })
}

export function resetOAuthState() {
  authCodes.clear()
  tokens.clear()
  refreshTokens.clear()
}
