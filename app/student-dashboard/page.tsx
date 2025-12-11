"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, LogOut, Star, CheckCircle, XCircle, AlertCircle } from "lucide-react"
import Link from "next/link"
import { TutorSearchBar } from "@/components/tutor-search-bar"
import { RecommendedTutors } from "@/components/recommended-tutors"
import { ChatForum } from "@/components/chat-forum"

interface TutoringRequest {
  id: string
  subject: string
  tutor?: string
  status: "pending" | "accepted" | "rejected"
  createdAt: string
}

interface Session {
  id: string
  subject: string
  tutor: string
  date: string
  duration: number
}

interface User {
  id: string
  name: string
  email: string
  role: string
}

export default function StudentDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [activeTab, setActiveTab] = useState("browse")
  const [selectedSubject, setSelectedSubject] = useState("")
  const [subjects, setSubjects] = useState<string[]>([
    "Mathematics",
    "English",
    "Science",
    "History",
    "Programming",
    "Spanish",
    "French",
    "SAT Prep",
    "ACT Prep",
    "Music",
    "Seguridad de Aplicaciones", // Added new subject for application security
  ])
  const [requests, setRequests] = useState<TutoringRequest[]>([])
  const [sessions, setSessions] = useState<Session[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Load user from localStorage
    const storedUser = localStorage.getItem("user")
    if (!storedUser) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(storedUser))
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/login")
  }

  const handleRequestTutor = async () => {
    if (!selectedSubject) {
      alert("Please select a subject")
      return
    }

    setIsLoading(true)
    try {
      const newRequest: TutoringRequest = {
        id: Math.random().toString(36).substr(2, 9),
        subject: selectedSubject,
        status: "pending",
        createdAt: new Date().toLocaleDateString(),
      }
      setRequests([...requests, newRequest])
      setSelectedSubject("")
      alert("Tutoring request submitted successfully!")
    } catch (error) {
      alert("Failed to submit request")
    } finally {
      setIsLoading(false)
    }
  }

  const handleRateTutor = (sessionId: string) => {
    const rating = prompt("Rate your tutor (1-5):")
    if (rating) {
      alert("Thank you for your rating!")
    }
  }

  if (!user) {
    return null
  }

  return (
    <main className="min-h-screen bg-black">
      {/* Navigation */}
      <nav className="border-b border-border bg-slate-900 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-primary">TutorConnect</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Welcome, {user.name}</span>
            <Link href="/profile">
              <Button variant="outline" size="sm">
                Profile
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border overflow-x-auto">
          <button
            onClick={() => setActiveTab("browse")}
            className={`pb-2 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === "browse"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Browse Tutors
          </button>
          <button
            onClick={() => setActiveTab("recommended")}
            className={`pb-2 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === "recommended"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Recommended
          </button>
          <button
            onClick={() => setActiveTab("request")}
            className={`pb-2 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === "request"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Request Tutor
          </button>
          <button
            onClick={() => setActiveTab("requests")}
            className={`pb-2 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === "requests"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            My Requests
          </button>
          <button
            onClick={() => setActiveTab("sessions")}
            className={`pb-2 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === "sessions"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Sessions
          </button>
          <button
            onClick={() => setActiveTab("chat")}
            className={`pb-2 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === "chat"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Forum & Chat
          </button>
        </div>

        {/* Browse Tutors Tab */}
        {activeTab === "browse" && (
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">Find a Tutor</h2>
              <TutorSearchBar />
            </Card>
          </div>
        )}

        {/* Recommended Tutors Tab */}
        {activeTab === "recommended" && (
          <div>
            <RecommendedTutors />
          </div>
        )}

        {/* Request Tutor Tab */}
        {activeTab === "request" && (
          <Card className="p-6 max-w-2xl">
            <h2 className="text-2xl font-bold mb-6">Request a Tutor</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Select Subject</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-lg bg-background"
                >
                  <option value="">Choose a subject...</option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>
              <Button onClick={handleRequestTutor} className="w-full" size="lg" disabled={isLoading}>
                {isLoading ? "Submitting..." : "Submit Request"}
              </Button>
            </div>
          </Card>
        )}

        {/* My Requests Tab */}
        {activeTab === "requests" && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">My Tutoring Requests</h2>
            {requests.length === 0 ? (
              <Card className="p-6">
                <p className="text-muted-foreground">No requests yet</p>
              </Card>
            ) : (
              requests.map((request) => (
                <Card key={request.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{request.subject}</h3>
                      <p className="text-sm text-muted-foreground">Requested: {request.createdAt}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {request.status === "pending" && (
                        <>
                          <AlertCircle className="w-5 h-5 text-amber-500" />
                          <span className="text-sm font-medium">Pending</span>
                        </>
                      )}
                      {request.status === "accepted" && (
                        <>
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          <span className="text-sm font-medium">Accepted</span>
                        </>
                      )}
                      {request.status === "rejected" && (
                        <>
                          <XCircle className="w-5 h-5 text-destructive" />
                          <span className="text-sm font-medium">Rejected</span>
                        </>
                      )}
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        {/* Sessions Tab */}
        {activeTab === "sessions" && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">My Sessions</h2>
            {sessions.length === 0 ? (
              <Card className="p-6">
                <p className="text-muted-foreground">No sessions scheduled yet</p>
              </Card>
            ) : (
              sessions.map((session) => (
                <Card key={session.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{session.subject}</h3>
                      <p className="text-sm text-muted-foreground">With: {session.tutor}</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        {session.date} • {session.duration} minutes
                      </p>
                    </div>
                    <Button onClick={() => handleRateTutor(session.id)} variant="outline">
                      <Star className="w-4 h-4 mr-2" />
                      Rate
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        {/* Forum & Chat Tab */}
        {activeTab === "chat" && (
          <div className="space-y-6">
            <ChatForum roomName="Mathematics Help" subject="Mathematics" />
            <ChatForum roomName="Programming Questions" subject="Programming" />
            <ChatForum roomName="General Discussion" subject="General" />
          </div>
        )}
      </div>
    </main>
  )
}
