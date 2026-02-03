"use client"

import { useState } from "react"
import { loginApi } from "../api/auth.api"
import { LoginPayload } from "../types/auth.types"

export function useLogin() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function login(payload: LoginPayload) {
    setLoading(true)
    setError(null)

    try {
      const result = await loginApi(payload)
      return result
    } catch (err) {
      setError("Email or password is incorrect")
      throw err
    } finally {
      setLoading(false)
    }
  }

  return {
    login,
    loading,
    error,
  }
}
