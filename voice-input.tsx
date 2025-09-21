"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Mic, MicOff } from "lucide-react"
import { useVoiceRecognition } from "@/hooks/use-voice-recognition"
import { useI18n } from "@/lib/i18n/context"
import { cn } from "@/lib/utils"

interface VoiceInputProps {
  onTranscript: (text: string) => void
  className?: string
  size?: "sm" | "default" | "lg"
}

export function VoiceInput({ onTranscript, className, size = "default" }: VoiceInputProps) {
  const { t } = useI18n()
  const [error, setError] = useState<string | null>(null)

  const { isListening, transcript, isSupported, startListening, stopListening, resetTranscript } = useVoiceRecognition({
    onResult: (text) => {
      onTranscript(text)
      resetTranscript()
    },
    onError: (err) => {
      setError(err)
      setTimeout(() => setError(null), 3000)
    },
    continuous: false,
    interimResults: true,
  })

  if (!isSupported) {
    return (
      <Button variant="outline" size={size} disabled className={className}>
        <MicOff className="h-4 w-4" />
      </Button>
    )
  }

  const handleToggle = () => {
    if (isListening) {
      stopListening()
    } else {
      setError(null)
      startListening()
    }
  }

  return (
    <div className="relative">
      <Button
        variant={isListening ? "destructive" : "outline"}
        size={size}
        onClick={handleToggle}
        className={cn("transition-all duration-200", isListening && "animate-pulse", className)}
      >
        {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
      </Button>

      {isListening && (
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-green-100 text-green-800 px-2 py-1 rounded text-xs whitespace-nowrap">
          {t("listening")}
        </div>
      )}

      {error && (
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-red-100 text-red-800 px-2 py-1 rounded text-xs whitespace-nowrap">
          {t("error")}
        </div>
      )}
    </div>
  )
}
