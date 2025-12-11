import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, Users, Star, Clock } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Navigation */}
      <nav className="border-b border-border bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-primary">TutorConnect</h1>
          </div>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-balance mb-4">Connect with Expert Tutors</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Find personalized tutoring sessions tailored to your learning needs. Learn from experienced tutors and
            achieve your academic goals.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="p-6">
            <Users className="w-12 h-12 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-2">Expert Tutors</h3>
            <p className="text-sm text-muted-foreground">Connect with qualified tutors in various subjects</p>
          </Card>

          <Card className="p-6">
            <Clock className="w-12 h-12 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-2">Flexible Schedule</h3>
            <p className="text-sm text-muted-foreground">Book sessions at times that work for you</p>
          </Card>

          <Card className="p-6">
            <Star className="w-12 h-12 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-2">Ratings & Reviews</h3>
            <p className="text-sm text-muted-foreground">See verified ratings from other students</p>
          </Card>

          <Card className="p-6">
            <BookOpen className="w-12 h-12 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-2">Many Subjects</h3>
            <p className="text-sm text-muted-foreground">Choose from Math, Science, Languages, and more</p>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Learning?</h3>
          <div className="flex gap-4 justify-center">
            <Link href="/register?role=student">
              <Button size="lg">Join as Student</Button>
            </Link>
            <Link href="/register?role=tutor">
              <Button size="lg" variant="outline">
                Become a Tutor
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
