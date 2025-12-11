"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, LogOut, Camera, Save } from "lucide-react"
import { TutorQuestionnaire } from "@/components/tutor-questionnaire"

interface UserProfile {
  id: string
  name: string
  email: string
  role: "student" | "tutor"
  bio: string
  subjects: string[]
  profilePicture: string
  availability?: string
  rating?: number
  studentsCount?: number
  profileComplete?: boolean
  profileAnswers?: Array<{ question: string; answer: string }>
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<UserProfile | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState<Partial<UserProfile>>({})
  const [isSaving, setIsSaving] = useState(false)
  const [activeTab, setActiveTab] = useState<"edit" | "questionnaire">("edit")

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (!storedUser) {
      router.push("/login")
      return
    }
    const userData = JSON.parse(storedUser)
    setUser(userData as UserProfile)
    setFormData(userData)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/login")
  }

  const handleProfilePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({
          ...formData,
          profilePicture: reader.result as string,
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSaveProfile = async () => {
    setIsSaving(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))
      setUser(formData as UserProfile)
      localStorage.setItem("user", JSON.stringify(formData))
      setIsEditing(false)
      alert("Profile updated successfully!")
    } catch (error) {
      alert("Failed to update profile")
    } finally {
      setIsSaving(false)
    }
  }

  const handleQuestionnaireComplete = (answers: Array<{ question: string; answer: string }>) => {
    const updatedUser = {
      ...formData,
      profileComplete: true,
      profileAnswers: answers,
    } as UserProfile
    setUser(updatedUser)
    localStorage.setItem("user", JSON.stringify(updatedUser))
    setActiveTab("edit")
    alert("Perfil completado exitosamente!")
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
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      {/* Profile Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Tabs for tutor profile sections */}
        {user.role === "tutor" && (
          <div className="flex gap-4 mb-8 border-b border-border">
            <button
              onClick={() => setActiveTab("edit")}
              className={`pb-2 px-4 font-medium transition-colors ${
                activeTab === "edit" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"
              }`}
            >
              Profile Info
            </button>
            {!user.profileComplete && (
              <button
                onClick={() => setActiveTab("questionnaire")}
                className={`pb-2 px-4 font-medium transition-colors ${
                  activeTab === "questionnaire" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"
                }`}
              >
                Complete Profile
              </button>
            )}
          </div>
        )}

        {/* Questionnaire Tab */}
        {user.role === "tutor" && activeTab === "questionnaire" && (
          <TutorQuestionnaire
            onComplete={handleQuestionnaireComplete}
            isCompleted={user.profileComplete || false}
            completedAnswers={user.profileAnswers}
          />
        )}

        {/* Profile Edit Tab */}
        {activeTab === "edit" && (
          <Card className="p-8">
            {/* Profile Header */}
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-end gap-6">
                <div className="relative">
                  <img
                    src={formData.profilePicture || "/placeholder.svg?height=120&width=120&query=user profile"}
                    alt={user.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-primary"
                  />
                  {isEditing && (
                    <label className="absolute bottom-0 right-0 bg-primary text-primary-foreground p-2 rounded-full cursor-pointer hover:bg-primary/90">
                      <Camera className="w-5 h-5" />
                      <input type="file" accept="image/*" onChange={handleProfilePictureChange} className="hidden" />
                    </label>
                  )}
                </div>
                <div>
                  <h1 className="text-3xl font-bold">{user.name}</h1>
                  <p className="text-muted-foreground mb-2">{user.email}</p>
                  <p className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full inline-block capitalize">
                    {user.role}
                  </p>
                </div>
              </div>

              {!isEditing ? (
                <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
              ) : (
                <div className="flex gap-2">
                  <Button onClick={handleSaveProfile} disabled={isSaving}>
                    <Save className="w-4 h-4 mr-2" />
                    {isSaving ? "Saving..." : "Save"}
                  </Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                </div>
              )}
            </div>

            {/* Profile Form */}
            <div className="space-y-6">
              {/* Bio */}
              <div>
                <label className="block text-sm font-medium mb-2">Bio</label>
                {isEditing ? (
                  <textarea
                    name="bio"
                    value={formData.bio || ""}
                    onChange={handleInputChange}
                    placeholder="Tell students/tutors about yourself..."
                    rows={4}
                    className="w-full px-3 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                ) : (
                  <p className="text-foreground">{user.bio || "No bio added yet"}</p>
                )}
              </div>

              {/* Subjects */}
              <div>
                <label className="block text-sm font-medium mb-2">Subjects</label>
                {isEditing ? (
                  <select
                    name="subjects"
                    multiple
                    value={formData.subjects || []}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        subjects: Array.from(e.target.selectedOptions, (option) => option.value),
                      })
                    }
                    className="w-full px-3 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="English">English</option>
                    <option value="Science">Science</option>
                    <option value="History">History</option>
                    <option value="Programming">Programming</option>
                    <option value="Spanish">Spanish</option>
                    <option value="French">French</option>
                  </select>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {user.subjects.map((subject) => (
                      <span key={subject} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                        {subject}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Tutor-specific fields */}
              {user.role === "tutor" && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">Availability</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="availability"
                        value={formData.availability || ""}
                        onChange={handleInputChange}
                        placeholder="e.g., Monday-Friday, 3PM-8PM"
                        className="w-full px-3 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    ) : (
                      <p className="text-foreground">{user.availability || "Not specified"}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div className="bg-secondary/50 p-4 rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">Rating</p>
                      <p className="text-2xl font-bold flex items-center gap-2">★ {user.rating || 0}</p>
                    </div>
                    <div className="bg-secondary/50 p-4 rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">Students Taught</p>
                      <p className="text-2xl font-bold">{user.studentsCount || 0}</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </Card>
        )}
      </div>
    </main>
  )
}
