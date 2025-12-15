"use client"
import { LoginForm } from "./login-form"
import Image from "next/image"

interface LoginPageProps {
  onLogin: (role: 0 | 1, data: { studentNumber?: string; nurseid?: string; password: string; name: string }) => void
}

export function LoginPage({ onLogin }: LoginPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-accent flex items-center justify-center p-4">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 bg-primary shadow-lg border-b-4 border-accent">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Image
              src="/pcb-clinic-logo.png"
              alt="PCB Clinic Logo"
              width={60}
              height={60}
              className="rounded-lg shadow-md"
            />
            <div>
              <h1 className="text-2xl font-bold text-primary-foreground">PCB Clinic</h1>
              <p className="text-sm text-primary-foreground/90">Information System</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Centered Login Form */}
      <div className="w-full max-w-md mt-16">
        <div className="bg-card rounded-2xl shadow-2xl p-8 border border-border">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-card-foreground mb-2">Welcome</h2>
            <p className="text-muted-foreground">Sign in to access the clinic system</p>
          </div>

          <LoginForm onSuccess={onLogin} />

          {/* Footer Info */}
          <div className="mt-8 pt-6 border-t border-border">
            <div className="space-y-3 text-sm text-muted-foreground"></div>
          </div>
        </div>

        {/* Info Section Below */}
        <div className="mt-8 text-white text-center">
          <p className="text-sm opacity-90">Polytechnic College of Botolan Clinic Information Management System</p>
        </div>
      </div>
    </div>
  )
}
