'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Welcome to De Jongh's Panelbeating Centre! 👋\n\nI'm here to help you with all your auto body repair needs. Whether you need collision repair, dent removal, spray painting, or just have questions about our services, I'm ready to assist you.\n\nHow can I help you today?"
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [language, setLanguage] = useState<'en' | 'af'>('en')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          language
        }),
      })

      if (!response.ok) throw new Error('Failed to get response')

      const data = await response.json()
      const assistantMessage: Message = {
        role: 'assistant',
        content: data.message
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error:', error)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.'
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const quickActions = [
    { label: 'Get an Estimate', value: 'I need a repair estimate' },
    { label: 'Book Appointment', value: 'I want to book an appointment' },
    { label: 'Service Status', value: 'Check status of my repair' },
    { label: 'Our Services', value: 'What services do you offer?' },
  ]

  return (
    <main className="flex min-h-screen flex-col items-center bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="w-full bg-brand-blue text-white py-6 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">De Jongh's Panelbeating Centre</h1>
          <p className="text-blue-100">Your Trusted Auto Body Repair Specialists</p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded text-sm ${language === 'en' ? 'bg-white text-brand-blue' : 'bg-blue-600 hover:bg-blue-500'}`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('af')}
              className={`px-3 py-1 rounded text-sm ${language === 'af' ? 'bg-white text-brand-blue' : 'bg-blue-600 hover:bg-blue-500'}`}
            >
              Afrikaans
            </button>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="w-full max-w-4xl flex-1 flex flex-col p-4">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto mb-4 space-y-4 bg-white rounded-lg shadow-md p-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-4 ${
                  message.role === 'user'
                    ? 'bg-brand-blue text-white'
                    : 'bg-gray-100 text-gray-800 border border-gray-200'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold">
                      DJ
                    </div>
                    <span className="font-semibold text-sm">De Jongh's Assistant</span>
                  </div>
                )}
                <div className="whitespace-pre-wrap">{message.content}</div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-lg p-4 border border-gray-200">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        {messages.length === 1 && (
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2 font-medium">Quick Actions:</p>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => setInput(action.value)}
                  className="px-4 py-2 bg-white border-2 border-brand-blue text-brand-blue rounded-lg hover:bg-brand-blue hover:text-white transition-colors text-sm font-medium"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message here..."
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-brand-blue text-gray-800"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-6 py-3 bg-brand-orange text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium transition-colors"
          >
            Send
          </button>
        </form>

        {/* Info Footer */}
        <div className="mt-4 text-center text-sm text-gray-600">
          <p>🔧 Panel Beating • 🎨 Spray Painting • 🚗 Collision Repair • 🛡️ Insurance Claims</p>
        </div>
      </div>
    </main>
  )
}
