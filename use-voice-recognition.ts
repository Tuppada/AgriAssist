"use client"

import { useState, useEffect, useCallback } from "react"
import { useI18n } from "@/lib/i18n/context"

interface UseVoiceRecognitionProps {
  onResult?: (transcript: string) => void
  onError?: (error: string) => void
  continuous?: boolean
  interimResults?: boolean
}

export function useVoiceRecognition({
  onResult,
  onError,
  continuous = false,
  interimResults = true,
}: UseVoiceRecognitionProps = {}) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [isSupported, setIsSupported] = useState(false)
  const { language } = useI18n()

  const recognition =
    typeof window !== "undefined" ? new (window.webkitSpeechRecognition || window.SpeechRecognition)() : null

  useEffect(() => {
    if (recognition) {
      setIsSupported(true)

      // Configure recognition
      recognition.continuous = continuous
      recognition.interimResults = interimResults
      recognition.lang = language === "hi" ? "hi-IN" : language === "te" ? "te-IN" : "en-US"

      recognition.onstart = () => {
        setIsListening(true)
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognition.onresult = (event) => {
        let finalTranscript = ""
        let interimTranscript = ""

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript
          } else {
            interimTranscript += transcript
          }
        }

        const fullTranscript = finalTranscript || interimTranscript
        setTranscript(fullTranscript)

        if (finalTranscript && onResult) {
          onResult(finalTranscript)
        }
      }

      recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error)
        setIsListening(false)
        if (onError) {
          onError(event.error)
        }
      }
    } else {
      setIsSupported(false)
    }

    return () => {
      if (recognition) {
        recognition.abort()
      }
    }
  }, [recognition, continuous, interimResults, language, onResult, onError])

  const startListening = useCallback(() => {
    if (recognition && !isListening) {
      setTranscript("")
      recognition.start()
    }
  }, [recognition, isListening])

  const stopListening = useCallback(() => {
    if (recognition && isListening) {
      recognition.stop()
    }
  }, [recognition, isListening])

  const resetTranscript = useCallback(() => {
    setTranscript("")
  }, [])

  return {
    isListening,
    transcript,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
  }
}
