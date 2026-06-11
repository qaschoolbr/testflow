import crypto from 'crypto'

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'

export const MFA_DEMO_USER = {
  email: 'mfa@automation.io',
  password: 'MfaDemo123!',
  name: 'MFA Demo User',
}

export const MFA_DEMO_SECRET = 'JBSWY3DPEHPK3PXP'

const enrolledUsers = new Map()
const pendingChallenges = new Map()
const backupCodes = new Map()

function base32Decode(input) {
  const str = input.replace(/=+$/, '').toUpperCase()
  let bits = 0
  let value = 0
  const output = []
  for (const char of str) {
    const idx = BASE32_ALPHABET.indexOf(char)
    if (idx === -1) continue
    value = (value << 5) | idx
    bits += 5
    if (bits >= 8) {
      output.push((value >>> (bits - 8)) & 255)
      bits -= 8
    }
  }
  return Buffer.from(output)
}

export function generateTotp(secret, windowOffset = 0, step = 30) {
  const key = base32Decode(secret)
  const counter = Math.floor(Date.now() / 1000 / step) + windowOffset
  const buf = Buffer.alloc(8)
  buf.writeBigUInt64BE(BigInt(counter))
  const hmac = crypto.createHmac('sha1', key).update(buf).digest()
  const offset = hmac[hmac.length - 1] & 0x0f
  const code = (
    ((hmac[offset] & 0x7f) << 24)
    | ((hmac[offset + 1] & 0xff) << 16)
    | ((hmac[offset + 2] & 0xff) << 8)
    | (hmac[offset + 3] & 0xff)
  ) % 1_000_000
  return String(code).padStart(6, '0')
}

function verifyTotp(secret, code, window = 1) {
  for (let w = -window; w <= window; w += 1) {
    if (generateTotp(secret, w) === String(code).padStart(6, '0')) return true
  }
  return false
}

function generateBackupCodes() {
  return Array.from({ length: 5 }, () => crypto.randomBytes(4).toString('hex'))
}

function seedMfa() {
  enrolledUsers.clear()
  pendingChallenges.clear()
  backupCodes.clear()
  enrolledUsers.set(MFA_DEMO_USER.email, {
    ...MFA_DEMO_USER,
    secret: MFA_DEMO_SECRET,
    enrolledAt: new Date().toISOString(),
  })
  backupCodes.set(MFA_DEMO_USER.email, generateBackupCodes())
}

export function initMfa() {
  seedMfa()
}

export function resetMfa() {
  seedMfa()
  return { message: 'MFA state reset', enrolled: [...enrolledUsers.keys()] }
}

export function getMfaMeta() {
  return {
    type: 'totp-mfa-simulator',
    algorithm: 'SHA1',
    digits: 6,
    period: 30,
    demoUser: MFA_DEMO_USER.email,
    demoPassword: MFA_DEMO_USER.password,
    demoSecret: MFA_DEMO_SECRET,
    note: 'Use GET /api/mfa/test-code in automation to fetch current TOTP (test env only)',
    otpauthUrl: `otpauth://totp/AutomationSandbox:${encodeURIComponent(MFA_DEMO_USER.email)}?secret=${MFA_DEMO_SECRET}&issuer=AutomationSandbox`,
    enrolledCount: enrolledUsers.size,
  }
}

export function getTestCode() {
  return {
    code: generateTotp(MFA_DEMO_SECRET),
    validForSeconds: 30 - (Math.floor(Date.now() / 1000) % 30),
    secret: MFA_DEMO_SECRET,
    warning: 'Test-only endpoint — never expose in production',
  }
}

export function enrollUser(email, secret = MFA_DEMO_SECRET) {
  if (!email) throw new Error('email is required')
  enrolledUsers.set(email, { email, secret, enrolledAt: new Date().toISOString() })
  backupCodes.set(email, generateBackupCodes())
  return {
    email,
    secret,
    otpauthUrl: `otpauth://totp/AutomationSandbox:${encodeURIComponent(email)}?secret=${secret}&issuer=AutomationSandbox`,
    backupCodes: backupCodes.get(email),
  }
}

export function verifyMfaCode(email, code) {
  const user = enrolledUsers.get(email)
  if (!user) throw new Error('User not enrolled in MFA')
  if (verifyTotp(user.secret, code)) return { verified: true, method: 'totp' }
  const codes = backupCodes.get(email) ?? []
  const idx = codes.indexOf(code)
  if (idx >= 0) {
    codes.splice(idx, 1)
    backupCodes.set(email, codes)
    return { verified: true, method: 'backup_code', remainingBackupCodes: codes.length }
  }
  throw new Error('Invalid TOTP or backup code')
}

export function loginStepOne(email, password) {
  if (email === MFA_DEMO_USER.email && password === MFA_DEMO_USER.password) {
    if (!enrolledUsers.has(email)) throw new Error('User not enrolled in MFA')
    const challengeId = `mfa-${crypto.randomBytes(12).toString('hex')}`
    pendingChallenges.set(challengeId, {
      email,
      createdAt: Date.now(),
      expiresAt: Date.now() + 300000,
    })
    return {
      mfaRequired: true,
      challengeId,
      methods: ['totp', 'backup_code'],
      message: 'Enter 6-digit code from authenticator app',
    }
  }
  throw new Error('Invalid credentials')
}

export function loginStepTwo(challengeId, code) {
  const challenge = pendingChallenges.get(challengeId)
  if (!challenge) throw new Error('Invalid or expired challenge')
  if (Date.now() > challenge.expiresAt) {
    pendingChallenges.delete(challengeId)
    throw new Error('Challenge expired')
  }
  verifyMfaCode(challenge.email, code)
  pendingChallenges.delete(challengeId)
  return {
    user: { id: 'mfa-demo-1', email: challenge.email, name: MFA_DEMO_USER.name },
    token: 'sandbox-mfa-jwt-token-demo',
    mfaVerified: true,
  }
}

export function isEnrolled(email) {
  return enrolledUsers.has(email)
}
