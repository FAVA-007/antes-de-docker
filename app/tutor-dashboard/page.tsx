"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, LogOut, Clock, Star, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"
import { ChatForum } from "@/components/chat-forum"
import { TutorQuestionnaire } from "@/components/tutor-questionnaire"

interface Request {
  id: string
  student: string
  subject: string
  status: "pending" | "accepted" | "rejected"
  createdAt: string
}

interface Session {
  id: string
  student: string
  subject: string
  date: string
  duration: number
}

interface Rating {
  id: string
  student: string
  score: number
  comment: string
}

interface User {
  id: string
  name: string
  email: string
  role: string
  profileComplete?: boolean
  profileAnswers?: Array<{ question: string; answer: string }>
}

export default function TutorDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [activeTab, setActiveTab] = useState("requests")
  const [requests, setRequests] = useState<Request[]>([])
  const [sessions, setSessions] = useState<Session[]>([])
  const [ratings, setRatings] = useState<Rating[]>([])
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedDuration, setSelectedDuration] = useState("")

  useEffect(() => {
    // Load user from localStorage
    const storedUser = localStorage.getItem("user")
    if (!storedUser) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(storedUser))
  }, [router])

  const handleQuestionnaireComplete = (answers: Array<{ question: string; answer: string }>) => {
    if (!user) return
    const updatedUser = {
      ...user,
      profileComplete: true,
      profileAnswers: answers,
    }
    setUser(updatedUser)
    localStorage.setItem("user", JSON.stringify(updatedUser))
    alert("Perfil completado exitosamente!")
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/login")
  }

  const handleAcceptRequest = (requestId: string) => {
    setRequests(requests.map((r) => (r.id === requestId ? { ...r, status: "accepted" } : r)))
    alert("Request accepted!")
  }

  const handleRejectRequest = (requestId: string) => {
    setRequests(requests.map((r) => (r.id === requestId ? { ...r, status: "rejected" } : r)))
    alert("Request rejected!")
  }

  const handleRegisterSession = (requestId: string) => {
    if (!selectedDate || !selectedDuration) {
      alert("Please fill in all fields")
      return
    }
    alert("Session registered successfully!")
    setSelectedDate("")
    setSelectedDuration("")
  }

  const averageRating =
    ratings.length > 0 ? (ratings.reduce((sum, r) => sum + r.score, 0) / ratings.length).toFixed(1) : "N/A"

  if (!user) {
    return null
  }

  if (!user.profileComplete) {
    return (
      <main className="min-h-screen bg-black">
        <nav className="border-b border-border bg-slate-900 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-primary">TutorConnect</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Welcome, {user.name}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 py-8">
          <TutorQuestionnaire onComplete={handleQuestionnaireComplete} isCompleted={false} />
        </div>
      </main>
    )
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
            onClick={() => setActiveTab("requests")}
            className={`pb-2 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === "requests"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Requests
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
            onClick={() => setActiveTab("ratings")}
            className={`pb-2 px-4 font-medium transition-colors whitespace-nowrap ${
              activeTab === "ratings"
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Ratings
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

        {/* Requests Tab */}
        {activeTab === "requests" && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Tutoring Requests</h2>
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
                      <p className="text-sm text-muted-foreground">Student: {request.student}</p>
                      <p className="text-sm text-muted-foreground">Requested: {request.createdAt}</p>
                    </div>
                    <div className="flex gap-2 flex-col">
                      {request.status === "pending" && (
                        <>
                          <Button
                            onClick={() => handleAcceptRequest(request.id)}
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Accept
                          </Button>
                          <Button onClick={() => handleRejectRequest(request.id)} variant="outline" size="sm">
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </>
                      )}
                      {request.status === "accepted" && (
                        <span className="flex items-center gap-2 text-sm font-medium text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          Accepted
                        </span>
                      )}
                      {request.status === "rejected" && (
                        <span className="flex items-center gap-2 text-sm font-medium text-destructive">
                          <XCircle className="w-4 h-4" />
                          Rejected
                        </span>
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
            <h2 className="text-2xl font-bold">Sessions</h2>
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
                      <p className="text-sm text-muted-foreground">Student: {session.student}</p>
                      <p className="text-sm text-muted-foreground">
                        {session.date} • {session.duration} minutes
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Clock className="w-4 h-4 mr-2" />
                      Complete
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        {/* Ratings Tab */}
        {activeTab === "ratings" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Your Ratings</h2>
              <div className="flex items-center gap-2">
                <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
                <span className="text-2xl font-bold">{averageRating}</span>
              </div>
            </div>

            {ratings.length === 0 ? (
              <Card className="p-6">
                <p className="text-muted-foreground">No ratings yet</p>
              </Card>
            ) : (
              ratings.map((rating) => (
                <Card key={rating.id} className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold">{rating.student}</h3>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < rating.score ? "text-amber-400 fill-amber-400" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{rating.comment}</p>
                </Card>
              ))
            )}
          </div>
        )}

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
