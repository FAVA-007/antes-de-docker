"use client"

import { useState, useRef, useEffect } from "react"
import { Send, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface ChatMessage {
  id: string
  userName: string
  userImage: string
  message: string
  timestamp: string
  isCurrentUser: boolean
}

interface ChatForumProps {
  roomName?: string
  subject?: string
}

export function ChatForum({ roomName = "General Discussion", subject = "General" }: ChatForumProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      userName: "Sarah",
      userImage: "/user-sarah.jpg",
      message: "Hi everyone! How do you approach word problems in algebra?",
      timestamp: "2:30 PM",
      isCurrentUser: false,
    },
    {
      id: "2",
      userName: "John",
      userImage: "/user-john.jpg",
      message: "I always start by identifying what we know and what we need to find",
      timestamp: "2:32 PM",
      isCurrentUser: false,
    },
    {
      id: "3",
      userName: "Adrian Alcantara",
      userImage: "/adrian-alcantara.jpg",
      message: "¡Gracias por incluirnos en tus planes, Michelle!",
      timestamp: "2:35 PM",
      isCurrentUser: false,
    },
  ])
  const [newMessage, setNewMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const message: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      userName: "You",
      userImage: "/user-profile-illustration.png",
      message: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isCurrentUser: true,
    }

    setMessages([...messages, message])
    setNewMessage("")
  }

  return (
    <Card className="flex flex-col h-96 bg-card">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <MessageSquare className="w-5 h-5" />
          {roomName}
        </h3>
        <p className="text-sm text-muted-foreground">{subject}</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.isCurrentUser ? "flex-row-reverse" : ""}`}>
            <img src={msg.userImage || "/placeholder.svg"} alt={msg.userName} className="w-8 h-8 rounded-full" />
            <div className={`flex flex-col ${msg.isCurrentUser ? "items-end" : ""}`}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium">{msg.userName}</span>
                <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
              </div>
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  msg.isCurrentUser ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
                }`}
              >
                <p className="text-sm">{msg.message}</p>
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-6 py-4 border-t border-border">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="flex-1 px-3 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <Button onClick={handleSendMessage} disabled={!newMessage.trim()} size="icon">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
