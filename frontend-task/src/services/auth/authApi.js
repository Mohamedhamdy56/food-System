import { apiClient } from '../api/client.js'

export function extractAuthPayload(res) {
  const body = res?.data
  const payload = body?.data ?? body
  return payload
}

export async function loginRequest({ email, password }) {
  const res = await apiClient.post('/auth/login', { email, password })
  return extractAuthPayload(res)
}

export async function registerRequest({ name, email, password }) {
  const res = await apiClient.post('/auth/register', {
    name,
    email,
    password,
  })
  return extractAuthPayload(res)
}

export async function forgotPasswordRequest({ email }) {
  const res = await apiClient.post('/auth/forgot-password', { email })
  const body = res?.data
  return { message: body?.message }
}

export async function verifyOtpRequest({ email, otp }) {
  const res = await apiClient.post('/auth/verify-otp', { email, otp })
  return extractAuthPayload(res)
}

export async function resetPasswordRequest({ newPassword, resetToken }) {
  const res = await apiClient.post('/auth/reset-password', {
    newPassword,
    resetToken,
  })
  return extractAuthPayload(res)
}
