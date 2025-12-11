import { type NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"

// This is a placeholder for database connection
// In production, you would connect to your actual database (Supabase, Neon, etc.)
const mockUsers: any[] = []

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, role } = await request.json()

    // Backend validation
    if (!name || !email || !password || !role) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 })
    }

    if (!["student", "tutor"].includes(role)) {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 })
    }

    // Check if user exists (in production, query your database)
    const userExists = mockUsers.some((u) => u.email === email)
    if (userExists) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user (in production, save to database)
    const user = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      role,
      password_hash: hashedPassword,
      createdAt: new Date(),
    }

    mockUsers.push(user)

    // Generate token (in production, use proper JWT)
    const token = Buffer.from(JSON.stringify({ userId: user.id, email: user.email })).toString("base64")

    return NextResponse.json(
      {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
