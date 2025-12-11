"use client"

import { Star, MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface TutorProfileModalProps {
  tutor: {
    id: string
    name: string
    email: string
    subjects: string[]
    rating: number
    studentsCount: number
    profilePicture?: string
    bio?: string
    responseTime?: string
  } | null
  isOpen: boolean
  onClose: () => void
  onContact?: (tutor: any) => void
}

export function TutorProfileModal({ tutor, isOpen, onClose, onContact }: TutorProfileModalProps) {
  if (!isOpen || !tutor) return null

  const handleContact = () => {
    onContact?.(tutor)
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Modal */}
      <div className="fixed left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-50">
        <Card className="p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Profile Header */}
          <div className="flex items-start gap-6 mb-6">
            <img
              src={tutor.profilePicture || "/placeholder.svg"}
              alt={tutor.name}
              className="w-24 h-24 rounded-full object-cover"
            />
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2">{tutor.name}</h2>
              <p className="text-muted-foreground mb-4">{tutor.email}</p>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Rating</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-bold text-lg">{tutor.rating}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Students</p>
                  <p className="font-bold text-lg mt-1">{tutor.studentsCount}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Response Time</p>
                  <p className="font-medium text-sm mt-1">{tutor.responseTime || "< 2 hours"}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bio */}
          {tutor.bio && (
            <div className="mb-6">
              <h3 className="font-semibold mb-2">About</h3>
              <p className="text-foreground">{tutor.bio}</p>
            </div>
          )}

          {/* Subjects */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {tutor.subjects.map((subject) => (
                <span key={subject} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
                  {subject}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button onClick={handleContact} className="flex-1 gap-2">
              <MessageCircle className="w-4 h-4" />
              Contact Tutor
            </Button>
            <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
              Close
            </Button>
          </div>
        </Card>
      </div>
    </>
  )
}
