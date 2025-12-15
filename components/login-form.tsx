"use client"

import type React from "react"
import { useState } from "react"

interface LoginFormProps {
  onSuccess: (role: 0 | 1, data: any) => void
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [identifier, setIdentifier] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [resetEmail, setResetEmail] = useState("")
  const [resetMessage, setResetMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate a brief loading delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Mock login - assume student if ID starts with number, nurse otherwise
    const isStudent = /^\d/.test(identifier)
    const mockUser = {
      id: identifier,
      name: isStudent ? "Student User" : "Nurse User",
      email: `${identifier}@pcb.edu`,
    }

    onSuccess(isStudent ? 1 : 0, mockUser)
    setLoading(false)
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setResetMessage("")

    // Simulate password reset - in production, this would send an email
    if (resetEmail) {
      setResetMessage("Password reset instructions have been sent to your email.")
      setTimeout(() => {
        setShowForgotPassword(false)
        setResetEmail("")
        setResetMessage("")
      }, 3000)
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-2">Student Number</label>
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="Enter your ID"
            required
            className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
          />
        </div>

        {/* Password Input */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-card-foreground">Password</label>
            <button
              type="button"
              onClick={() => setShowForgotPassword(true)}
              className="text-sm text-primary hover:text-primary/80 transition-colors"
            >
              Forgot Password?
            </button>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 rounded-lg font-semibold transition-colors bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      {showForgotPassword && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-card rounded-xl shadow-2xl p-6 max-w-md w-full border border-border">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-card-foreground mb-2">Reset Password</h3>
              <p className="text-sm text-muted-foreground">
                Enter your email address and we'll send you instructions to reset your password.
              </p>
            </div>

            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">Email Address</label>
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  required
                  className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                />
              </div>

              {resetMessage && (
                <div className="text-sm text-green-600 bg-green-50 rounded-lg p-3 border border-green-200">
                  {resetMessage}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotPassword(false)
                    setResetEmail("")
                    setResetMessage("")
                  }}
                  className="flex-1 py-2 rounded-lg font-medium transition-colors bg-muted text-muted-foreground hover:bg-muted/80"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-lg font-semibold transition-colors bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Send Reset Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
