"use client"

import { useState } from "react"
import { Search, X } from "lucide-react"
import { Card } from "@/components/ui/card"
import { TutorProfileModal } from "./tutor-profile-modal"

interface Tutor {
  id: string
  name: string
  email: string
  subjects: string[]
  rating: number
  studentsCount: number
  profilePicture?: string
  bio?: string
  responseTime?: string
}

interface TutorSearchBarProps {
  onSelectTutor?: (tutor: Tutor) => void
}

export function TutorSearchBar({ onSelectTutor }: TutorSearchBarProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<Tutor[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [selectedTutor, setSelectedTutor] = useState<Tutor | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const allTutors: Tutor[] = [
    {
      id: "1",
      name: "John Smith",
      email: "john@example.com",
      subjects: ["Mathematics", "Physics"],
      rating: 4.8,
      studentsCount: 45,
      profilePicture: "/tutor-profile.png",
      bio: "Experienced tutor specializing in mathematics and physics with 10+ years of teaching experience.",
      responseTime: "< 2 hours",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      email: "sarah@example.com",
      subjects: ["English", "History"],
      rating: 4.9,
      studentsCount: 52,
      profilePicture: "/tutor-profile.png",
      bio: "Passionate educator focused on English literature, writing, and historical analysis.",
      responseTime: "< 1 hour",
    },
    {
      id: "3",
      name: "Mike Chen",
      email: "mike@example.com",
      subjects: ["Programming", "Computer Science"],
      rating: 4.7,
      studentsCount: 38,
      profilePicture: "/tutor-profile.png",
      bio: "Software engineer turned tutor, specializing in modern programming languages and CS concepts.",
      responseTime: "< 3 hours",
    },
    {
      id: "4",
      name: "Dr. Lisa Anderson",
      email: "lisa@example.com",
      subjects: ["Mathematics", "Algebra", "Calculus"],
      rating: 4.9,
      studentsCount: 67,
      profilePicture: "/tutor-lisa.jpg",
      bio: "Expert in algebra, calculus, and test prep with a PhD in Mathematics.",
      responseTime: "< 2 hours",
    },
    {
      id: "5",
      name: "James Wilson",
      email: "james@example.com",
      subjects: ["Science", "Physics", "Chemistry"],
      rating: 4.8,
      studentsCount: 54,
      profilePicture: "/tutor-james.jpg",
      bio: "Physics and Chemistry specialist with hands-on laboratory experience.",
      responseTime: "< 1 hour",
    },
    {
      id: "6",
      name: "Emma Garcia",
      email: "emma@example.com",
      subjects: ["English", "Literature", "Writing"],
      rating: 4.9,
      studentsCount: 72,
      profilePicture: "/tutor-emma.jpg",
      bio: "Literature, writing, and test preparation expert with proven track record.",
      responseTime: "< 3 hours",
    },
    {
      id: "7",
      name: "Adrian Alcantara",
      email: "adrian@example.com",
      subjects: ["Seguridad de Aplicaciones", "Programming", "Cybersecurity"],
      rating: 4.95,
      studentsCount: 89,
      profilePicture: "/adrian-alcantara.jpg",
      bio: "Application Security specialist with 15+ years of cybersecurity expertise and real-world industry experience.",
      responseTime: "< 1 hour",
    },
    {
      id: "8",
      name: "Maria Rodriguez",
      email: "maria@example.com",
      subjects: ["Spanish", "Languages", "Culture"],
      rating: 4.85,
      studentsCount: 60,
      profilePicture: "/tutor-profile.png",
      bio: "Native Spanish speaker specializing in conversational fluency and cultural immersion.",
      responseTime: "< 2 hours",
    },
    {
      id: "9",
      name: "David Park",
      email: "david@example.com",
      subjects: ["Mathematics", "SAT Prep", "ACT Prep"],
      rating: 4.88,
      studentsCount: 71,
      profilePicture: "/tutor-profile.png",
      bio: "Certified test prep specialist with 8 years of SAT and ACT coaching experience.",
      responseTime: "< 1 hour",
    },
    {
      id: "10",
      name: "Sophie Laurent",
      email: "sophie@example.com",
      subjects: ["French", "Languages", "Culture"],
      rating: 4.82,
      studentsCount: 48,
      profilePicture: "/tutor-profile.png",
      bio: "Native French speaker with passion for language education and cultural exchange.",
      responseTime: "< 2 hours",
    },
  ]

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim() === "") {
      setSearchResults([])
      return
    }

    const filtered = allTutors.filter(
      (tutor) =>
        tutor.name.toLowerCase().includes(query.toLowerCase()) ||
        tutor.subjects.some((subject) => subject.toLowerCase().includes(query.toLowerCase())),
    )
    setSearchResults(filtered)
  }

  const handleSelectTutor = (tutor: Tutor) => {
    setSelectedTutor(tutor)
    setIsModalOpen(true)
  }

  const handleContactTutor = (tutor: Tutor) => {
    if (onSelectTutor) {
      onSelectTutor(tutor)
    }
    setSearchQuery("")
    setSearchResults([])
    setIsOpen(false)
  }

  return (
    <>
      <div className="relative w-full">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search tutors by name or subject..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => setIsOpen(true)}
            className="w-full pl-10 pr-10 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery("")
                setSearchResults([])
              }}
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          )}
        </div>

        {isOpen && searchResults.length > 0 && (
          <Card className="absolute top-full left-0 right-0 mt-2 p-2 z-50 max-h-96 overflow-y-auto">
            <div className="space-y-2">
              {searchResults.map((tutor) => (
                <div
                  key={tutor.id}
                  className="flex items-center justify-between p-3 hover:bg-secondary rounded-lg cursor-pointer transition-colors"
                  onClick={() => handleSelectTutor(tutor)}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <img
                      src={tutor.profilePicture || "/placeholder.svg"}
                      alt={tutor.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{tutor.name}</h4>
                      <p className="text-xs text-muted-foreground">{tutor.subjects.join(", ")}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium flex items-center gap-1">★ {tutor.rating}</p>
                    <p className="text-xs text-muted-foreground">{tutor.studentsCount} students</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      <TutorProfileModal
        tutor={selectedTutor}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedTutor(null)
        }}
        onContact={handleContactTutor}
      />
    </>
  )
}
