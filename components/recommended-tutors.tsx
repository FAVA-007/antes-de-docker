"use client"

import { useState } from "react"
import { Star, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface RecommendedTutor {
  id: string
  name: string
  subject: string
  rating: number
  studentsCount: number
  responseTime: string
  profilePicture: string
  bio: string
}

interface RecommendedTutorsProps {
  onContact?: (tutor: RecommendedTutor) => void
}

export function RecommendedTutors({ onContact }: RecommendedTutorsProps) {
  const [contactedTutorId, setContactedTutorId] = useState<string | null>(null)

  const recommendedTutors: RecommendedTutor[] = [
    {
      id: "1",
      name: "Dr. Lisa Anderson",
      subject: "Mathematics",
      rating: 4.9,
      studentsCount: 67,
      responseTime: "< 2 hours",
      profilePicture: "/tutor-lisa.jpg",
      bio: "Expert in algebra, calculus, and test prep",
    },
    {
      id: "2",
      name: "James Wilson",
      subject: "Science",
      rating: 4.8,
      studentsCount: 54,
      responseTime: "< 1 hour",
      profilePicture: "/tutor-james.jpg",
      bio: "Physics and Chemistry specialist",
    },
    {
      id: "3",
      name: "Emma Garcia",
      subject: "English",
      rating: 4.9,
      studentsCount: 72,
      responseTime: "< 3 hours",
      profilePicture: "/tutor-emma.jpg",
      bio: "Literature, writing, and test preparation",
    },
    {
      id: "7",
      name: "Adrian Alcantara",
      subject: "Seguridad de Aplicaciones",
      rating: 4.95,
      studentsCount: 89,
      responseTime: "< 1 hour",
      profilePicture: "/adrian-alcantara.jpg",
      bio: "Application Security specialist with 15+ years of cybersecurity expertise",
    },
  ]

  const handleContactTutor = (tutor: RecommendedTutor) => {
    setContactedTutorId(tutor.id)
    onContact?.(tutor)

    // Clear success message after 3 seconds
    setTimeout(() => {
      setContactedTutorId(null)
    }, 3000)
  }

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-6">Recommended Tutors for You</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendedTutors.map((tutor) => (
          <div key={tutor.id} className="relative">
            {contactedTutorId === tutor.id && (
              <div className="absolute inset-0 bg-green-50 border-2 border-green-500 rounded-lg flex items-center justify-center z-10 animate-in fade-in">
                <div className="text-center">
                  <div className="text-green-600 font-semibold mb-1">✓ Success!</div>
                  <div className="text-sm text-green-700">Tutor contacted successfully</div>
                </div>
              </div>
            )}

            <Card className="p-6 flex flex-col hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={tutor.profilePicture || "/placeholder.svg"}
                  alt={tutor.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{tutor.name}</h3>
                  <p className="text-sm text-muted-foreground">{tutor.subject}</p>
                </div>
              </div>

              <p className="text-sm text-foreground mb-4 flex-1">{tutor.bio}</p>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Rating:</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-medium">{tutor.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Students:</span>
                  <span className="font-medium">{tutor.studentsCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Response Time:</span>
                  <span className="font-medium">{tutor.responseTime}</span>
                </div>
              </div>

              <Button onClick={() => handleContactTutor(tutor)} className="w-full gap-2">
                <MessageCircle className="w-4 h-4" />
                Contact Tutor
              </Button>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
