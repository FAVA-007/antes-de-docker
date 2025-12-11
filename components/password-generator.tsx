"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Copy, RefreshCw, AlertCircle } from "lucide-react"

interface PasswordStrength {
  score: number
  label: string
  color: string
}

interface PasswordRequirement {
  regex: RegExp
  label: string
  met: boolean
}

export function PasswordGenerator({ onPasswordGenerated }: { onPasswordGenerated: (password: string) => void }) {
  const [showGenerator, setShowGenerator] = useState(false)
  const [generatedPassword, setGeneratedPassword] = useState("")
  const [copied, setCopied] = useState(false)

  const generateSecurePassword = (length = 12): string => {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const lowercase = "abcdefghijklmnopqrstuvwxyz"
    const numbers = "0123456789"
    const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?"

    // Ensure at least one of each type
    let password = ""
    password += uppercase[Math.floor(Math.random() * uppercase.length)]
    password += lowercase[Math.floor(Math.random() * lowercase.length)]
    password += numbers[Math.floor(Math.random() * numbers.length)]
    password += symbols[Math.floor(Math.random() * symbols.length)]

    // Fill the rest randomly
    const allChars = uppercase + lowercase + numbers + symbols
    for (let i = password.length; i < length; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)]
    }

    // Shuffle the password
    return password
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("")
  }

  const handleGenerate = () => {
    const newPassword = generateSecurePassword()
    setGeneratedPassword(newPassword)
    onPasswordGenerated(newPassword)
    setCopied(false)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPassword)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowGenerator(!showGenerator)}
          className="flex-1"
        >
          {showGenerator ? "Hide" : "Generate Strong Password"}
        </Button>
      </div>

      {showGenerator && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-3">
          <div className="space-y-2">
            <p className="text-xs font-medium text-foreground">Generated Password:</p>
            <div className="flex gap-2">
              <div className="flex-1 bg-background border rounded px-3 py-2 font-mono text-sm break-all">
                {generatedPassword || "Click generate to create a password"}
              </div>
              {generatedPassword && (
                <Button type="button" variant="outline" size="sm" onClick={handleCopy} className="px-3 bg-transparent">
                  {copied ? "✓ Copied" : <Copy className="w-4 h-4" />}
                </Button>
              )}
            </div>
          </div>

          <Button type="button" onClick={handleGenerate} variant="default" size="sm" className="w-full flex gap-2">
            <RefreshCw className="w-4 h-4" />
            Generate New Password
          </Button>

          <div className="text-xs space-y-1">
            <p className="font-medium text-foreground">Your password includes:</p>
            <ul className="space-y-1 text-muted-foreground">
              <li className="flex gap-2 items-center">
                <span className="text-primary">✓</span> Uppercase letters (A-Z)
              </li>
              <li className="flex gap-2 items-center">
                <span className="text-primary">✓</span> Lowercase letters (a-z)
              </li>
              <li className="flex gap-2 items-center">
                <span className="text-primary">✓</span> Numbers (0-9)
              </li>
              <li className="flex gap-2 items-center">
                <span className="text-primary">✓</span> Special characters (!@#$%^&*)
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export function PasswordStrengthIndicator({ password }: { password: string }) {
  const requirements: PasswordRequirement[] = [
    { regex: /.{8,}/, label: "At least 8 characters", met: false },
    { regex: /[A-Z]/, label: "Uppercase letter (A-Z)", met: false },
    { regex: /[a-z]/, label: "Lowercase letter (a-z)", met: false },
    { regex: /[0-9]/, label: "Number (0-9)", met: false },
    { regex: /[!@#$%^&*()_+\-=[\]{}|;:,.<>?]/, label: "Special character (!@#$%^&*)", met: false },
  ]

  const metRequirements = requirements.map((req) => ({
    ...req,
    met: req.regex.test(password),
  }))

  const getStrength = (): PasswordStrength => {
    const metCount = metRequirements.filter((r) => r.met).length
    if (metCount < 2) return { score: 0, label: "Very Weak", color: "text-destructive" }
    if (metCount < 3) return { score: 1, label: "Weak", color: "text-orange-500" }
    if (metCount < 4) return { score: 2, label: "Good", color: "text-yellow-500" }
    if (metCount < 5) return { score: 3, label: "Strong", color: "text-lime-500" }
    return { score: 4, label: "Very Strong", color: "text-green-500" }
  }

  const strength = getStrength()

  if (!password) return null

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Password Strength:</p>
          <span className={`text-sm font-medium ${strength.color}`}>{strength.label}</span>
        </div>

        {/* Strength bar */}
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all ${
              strength.score === 0
                ? "w-1/5 bg-destructive"
                : strength.score === 1
                  ? "w-2/5 bg-orange-500"
                  : strength.score === 2
                    ? "w-3/5 bg-yellow-500"
                    : strength.score === 3
                      ? "w-4/5 bg-lime-500"
                      : "w-full bg-green-500"
            }`}
          />
        </div>
      </div>

      {/* Requirements checklist */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground">Requirements:</p>
        <div className="space-y-1">
          {metRequirements.map((req, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs">
              {req.met ? (
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              )}
              <span className={req.met ? "text-foreground" : "text-muted-foreground"}>{req.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
