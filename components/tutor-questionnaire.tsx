"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Send, CheckCircle } from "lucide-react"

interface QuestionnaireAnswer {
  question: string
  answer: string
}

interface TutorQuestionnaireProps {
  onComplete: (answers: QuestionnaireAnswer[]) => void
  isCompleted: boolean
  completedAnswers?: QuestionnaireAnswer[]
}

const TUTOR_QUESTIONS = [
  {
    id: 1,
    question: "¿Cuál es tu experiencia impartiendo clases?",
    placeholder: "Describe tu experiencia docente...",
  },
  {
    id: 2,
    question: "¿Cuáles son las materias principales que enseñas?",
    placeholder: "Ej: Matemáticas, Programación, Física...",
  },
  {
    id: 3,
    question: "¿Qué certificaciones o títulos posees?",
    placeholder: "Describe tus certificaciones y diplomas...",
  },
  {
    id: 4,
    question: "¿Cuántos años de experiencia tienes en la enseñanza?",
    placeholder: "Ej: 5 años, 10 años...",
  },
  {
    id: 5,
    question: "¿Cuál es tu metodología de enseñanza?",
    placeholder: "Describe cómo abordas la enseñanza...",
  },
  {
    id: 6,
    question: "¿Cuál es tu disponibilidad para clases?",
    placeholder: "Ej: Lunes a Viernes 3PM-8PM, Fines de semana...",
  },
  {
    id: 7,
    question: "¿Has trabajado con estudiantes de diferentes niveles?",
    placeholder: "Describe tu experiencia con estudiantes de distintos niveles...",
  },
  {
    id: 8,
    question: "¿Cuál es tu tarifa por hora de tutoría?",
    placeholder: "Ej: $25/hora, $40/hora...",
  },
]

export function TutorQuestionnaire({ onComplete, isCompleted, completedAnswers = [] }: TutorQuestionnaireProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<QuestionnaireAnswer[]>(
    completedAnswers.length > 0 ? completedAnswers : TUTOR_QUESTIONS.map((q) => ({ question: q.question, answer: "" })),
  )
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "assistant"; text: string }>>([
    {
      role: "assistant",
      text: "Hola! Soy tu asistente de verificación de perfil. Te haré 8 preguntas importantes para completar tu perfil de tutor. Responde con honestidad y detalle para que otros estudiantes te encuentren fácilmente.",
    },
  ])
  const [currentInput, setCurrentInput] = useState("")
  const [viewMode, setViewMode] = useState<"questionnaire" | "review">(isCompleted ? "review" : "questionnaire")

  const handleSendAnswer = () => {
    if (!currentInput.trim()) return

    const updatedAnswers = [...answers]
    updatedAnswers[currentQuestion].answer = currentInput

    setChatMessages([
      ...chatMessages,
      { role: "user", text: currentInput },
      {
        role: "assistant",
        text:
          currentQuestion < TUTOR_QUESTIONS.length - 1
            ? `Gracias por tu respuesta. Ahora la siguiente pregunta: ${TUTOR_QUESTIONS[currentQuestion + 1].question}`
            : "¡Excelente! Has completado todas las preguntas. Tu perfil ha sido actualizado exitosamente.",
      },
    ])

    setAnswers(updatedAnswers)
    setCurrentInput("")

    if (currentQuestion < TUTOR_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handleCompleteQuestionnaire = () => {
    onComplete(answers)
    setViewMode("review")
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendAnswer()
    }
  }

  if (isCompleted && viewMode === "review") {
    return (
      <Card className="p-6 bg-green-50 border-green-200">
        <div className="flex items-center gap-3 mb-4">
          <CheckCircle className="w-6 h-6 text-green-600" />
          <h3 className="text-lg font-semibold text-green-900">Perfil Verificado</h3>
        </div>
        <p className="text-green-800 mb-4">
          Tu perfil ha sido completado exitosamente. Aquí está la información que proporcionaste:
        </p>
        <div className="space-y-3 mb-4">
          {answers.map((answer, idx) => (
            <div key={idx} className="bg-white p-3 rounded-lg">
              <p className="font-medium text-sm text-gray-700">{answer.question}</p>
              <p className="text-sm text-gray-600 mt-1">{answer.answer}</p>
            </div>
          ))}
        </div>
        <Button
          onClick={() => {
            setViewMode("questionnaire")
            setCurrentQuestion(0)
          }}
          variant="outline"
        >
          Editar Respuestas
        </Button>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-4">Completar Perfil de Tutor</h2>
      <p className="text-muted-foreground mb-6">
        Responde estas preguntas para completar tu perfil y que los estudiantes te encuentren fácilmente.
      </p>

      {/* Chat Interface */}
      <div className="bg-muted/50 rounded-lg p-4 h-96 overflow-y-auto mb-4 flex flex-col">
        <div className="flex-1 flex flex-col gap-3 mb-4">
          {chatMessages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-background border border-border rounded-bl-none"
                }`}
              >
                <p className="text-sm">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="flex gap-2">
        <textarea
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={TUTOR_QUESTIONS[currentQuestion]?.placeholder || "Escribe tu respuesta..."}
          rows={3}
          className="flex-1 px-3 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
        <Button onClick={handleSendAnswer} className="self-end">
          <Send className="w-4 h-4" />
        </Button>
      </div>

      {/* Progress */}
      <div className="mt-4">
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm text-muted-foreground">
            Pregunta {currentQuestion + 1} de {TUTOR_QUESTIONS.length}
          </p>
          <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${((currentQuestion + 1) / TUTOR_QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Complete Button */}
      {currentQuestion === TUTOR_QUESTIONS.length - 1 && answers[currentQuestion].answer && (
        <Button onClick={handleCompleteQuestionnaire} className="w-full mt-4 bg-green-600 hover:bg-green-700">
          <CheckCircle className="w-4 h-4 mr-2" />
          Completar Cuestionario
        </Button>
      )}
    </Card>
  )
}
