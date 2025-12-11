"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, Star, Users, Clock, SearchIcon } from "lucide-react"

interface Tutor {
  id: string
  name: string
  subjects: string[]
  rating: number
  studentsCount: number
  responseTime: string
  profilePicture: string
  bio: string
  hourlyRate: number
}

export default function DiscoverTutorsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubject, setSelectedSubject] = useState("All")
  const [sortBy, setSortBy] = useState("rating")

  const allTutors: Tutor[] = [
    {
      id: "1",
      name: "Dr. Lisa Anderson",
      subjects: ["Mathematics", "Algebra", "Calculus"],
      rating: 4.9,
      studentsCount: 67,
      responseTime: "< 2 hours",
      profilePicture: "/tutor-lisa.jpg",
      bio: "Expert in algebra, calculus, and test prep with 10+ years of experience",
      hourlyRate: 50,
    },
    {
      id: "2",
      name: "James Wilson",
      subjects: ["Science", "Physics", "Chemistry"],
      rating: 4.8,
      studentsCount: 54,
      responseTime: "< 1 hour",
      profilePicture: "/tutor-james.jpg",
      bio: "Physics and Chemistry specialist. Making complex topics simple.",
      hourlyRate: 45,
    },
    {
      id: "3",
      name: "Emma Garcia",
      subjects: ["English", "Literature", "Writing"],
      rating: 4.9,
      studentsCount: 72,
      responseTime: "< 3 hours",
      profilePicture: "/tutor-emma.jpg",
      bio: "Literature, writing, and test preparation expert",
      hourlyRate: 48,
    },
    {
      id: "4",
      name: "John Smith",
      subjects: ["Programming", "Web Development", "Python"],
      rating: 4.8,
      studentsCount: 45,
      responseTime: "< 30 mins",
      profilePicture: "/tutor-profile.png",
      bio: "Full-stack developer and coding instructor",
      hourlyRate: 55,
    },
    {
      id: "5",
      name: "Sarah Johnson",
      subjects: ["Spanish", "Languages", "Culture"],
      rating: 4.7,
      studentsCount: 38,
      responseTime: "< 1 hour",
      profilePicture: "/tutor-profile.png",
      bio: "Native Spanish speaker passionate about language education",
      hourlyRate: 40,
    },
    {
      id: "6",
      name: "Mike Chen",
      subjects: ["History", "Social Studies", "Test Prep"],
      rating: 4.8,
      studentsCount: 52,
      responseTime: "< 2 hours",
      profilePicture: "/tutor-profile.png",
      bio: "History enthusiast helping students ace their exams",
      hourlyRate: 42,
    },
    {
      id: "7",
      name: "Adrian Alcantara",
      subjects: ["Seguridad de Aplicaciones", "Programming", "Cybersecurity"],
      rating: 4.95,
      studentsCount: 89,
      responseTime: "< 1 hour",
      profilePicture: "/adrian-alcantara.jpg",
      bio: "Application Security specialist with 15+ years of experience in cybersecurity and secure coding",
      hourlyRate: 60,
    },
    {
      id: "8",
      name: "Maria Rodriguez",
      subjects: ["Spanish", "Languages", "Literature"],
      rating: 4.85,
      studentsCount: 60,
      responseTime: "< 2 hours",
      profilePicture: "/tutor-profile.png",
      bio: "Professional Spanish tutor with native fluency",
      hourlyRate: 42,
    },
    {
      id: "9",
      name: "David Park",
      subjects: ["Mathematics", "SAT Prep", "ACT Prep"],
      rating: 4.88,
      studentsCount: 71,
      responseTime: "< 1.5 hours",
      profilePicture: "/tutor-profile.png",
      bio: "Test prep specialist with 12+ years of teaching experience",
      hourlyRate: 52,
    },
    {
      id: "10",
      name: "Sophie Laurent",
      subjects: ["French", "Languages", "Culture"],
      rating: 4.82,
      studentsCount: 48,
      responseTime: "< 2 hours",
      profilePicture: "/tutor-profile.png",
      bio: "Native French speaker and certified language instructor",
      hourlyRate: 45,
    },
    {
      id: "11",
      name: "Alex Rodriguez",
      subjects: ["Programming", "JavaScript", "Web Development"],
      rating: 4.86,
      studentsCount: 64,
      responseTime: "< 45 mins",
      profilePicture: "/tutor-profile.png",
      bio: "Expert in modern web development frameworks and best practices",
      hourlyRate: 58,
    },
    {
      id: "12",
      name: "Dr. Christine Kim",
      subjects: ["Science", "Biology", "Chemistry"],
      rating: 4.91,
      studentsCount: 76,
      responseTime: "< 1.5 hours",
      profilePicture: "/tutor-profile.png",
      bio: "PhD in Chemistry, specializing in organic chemistry and biochemistry",
      hourlyRate: 55,
    },
  ]

  const subjects = ["All", ...new Set(allTutors.flatMap((t) => t.subjects))]

  // Filter and sort tutors
  const filteredTutors = allTutors
    .filter((tutor) => {
      const matchesSearch =
        tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tutor.subjects.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        tutor.bio.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesSubject = selectedSubject === "All" || tutor.subjects.includes(selectedSubject)

      return matchesSearch && matchesSubject
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating
      if (sortBy === "students") return b.studentsCount - a.studentsCount
      if (sortBy === "price-low") return a.hourlyRate - b.hourlyRate
      if (sortBy === "price-high") return b.hourlyRate - a.hourlyRate
      return 0
    })

  return (
    <main className="min-h-screen bg-black">
      {/* Navigation */}
      <nav className="border-b border-border bg-slate-900 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-primary">TutorConnect</h1>
          </Link>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Discover Expert Tutors</h1>
          <p className="text-muted-foreground text-lg">Find the perfect tutor for your learning goals</p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Search */}
          <div className="relative md:col-span-1">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tutors, subjects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Subject Filter */}
          <div>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="rating">Highest Rated</option>
              <option value="students">Most Students</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Tutors Grid */}
        {filteredTutors.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg">No tutors found matching your criteria</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTutors.map((tutor) => (
              <Card key={tutor.id} className="p-6 flex flex-col hover:shadow-lg transition-shadow">
                {/* Profile Section */}
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={tutor.profilePicture || "/placeholder.svg"}
                    alt={tutor.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{tutor.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      <span className="text-sm font-medium">{tutor.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-sm text-foreground mb-4 flex-1">{tutor.bio}</p>

                {/* Subjects */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {tutor.subjects.slice(0, 3).map((subject) => (
                      <span key={subject} className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs">
                        {subject}
                      </span>
                    ))}
                    {tutor.subjects.length > 3 && (
                      <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs">
                        +{tutor.subjects.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Stats */}
                <div className="space-y-2 mb-4 pb-4 border-b border-border text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Students
                    </span>
                    <span className="font-medium">{tutor.studentsCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Response
                    </span>
                    <span className="font-medium">{tutor.responseTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Hourly Rate</span>
                    <span className="font-semibold text-primary">${tutor.hourlyRate}/hr</span>
                  </div>
                </div>

                {/* CTA */}
                <Link href="/login">
                  <Button className="w-full">Contact Tutor</Button>
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
