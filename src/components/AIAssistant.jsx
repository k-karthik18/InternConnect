import Navbar from './Navbar'

import { useEffect, useMemo, useRef, useState } from 'react'

function AIAssistant() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(() => [
    {
      id: 'm-welcome',
      role: 'assistant',
      content:
        "Hi! I'm your AI career companion. Ask me anything about internships, resumes, interview prep, or career growth.",
      createdAt: new Date(),
    },
  ])
  const [isTyping, setIsTyping] = useState(false)

  const scrollRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    // Auto-focus input on mount
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    // Auto scroll to bottom on new messages
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isTyping])

  const canSend = useMemo(() => input.trim().length > 0 && !isTyping, [input, isTyping])

  function formatTime(date) {
    try {
      return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    } catch {
      return ''
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (canSend) handleSend()
    }
  }

  function handleSend() {
    const text = input.trim()
    if (!text) return

    const userMsg = { id: `m-${Date.now()}-u`, role: 'user', content: text, createdAt: new Date() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    // Simulate AI streaming reply
    const aiId = `m-${Date.now()}-a`
    const fullReply = generateMockReply(text)
    let current = ''

    setMessages((prev) => [...prev, { id: aiId, role: 'assistant', content: '', createdAt: new Date() }])

    const interval = setInterval(() => {
      // Stream 2-3 chars at a time
      const chunkSize = Math.floor(Math.random() * 2) + 2
      const next = fullReply.slice(current.length, current.length + chunkSize)
      current += next
      setMessages((prev) => prev.map((m) => (m.id === aiId ? { ...m, content: current } : m)))
      if (current.length >= fullReply.length) {
        clearInterval(interval)
        setIsTyping(false)
      }
    }, 25)
  }

  function generateMockReply(prompt) {
    // Very simple heuristic-based mock. Replace with real backend later.
    const lower = prompt.toLowerCase()
    if (lower.includes('resume')) {
      return (
        'Here are quick resume tips:\n' +
        '• Keep it to 1 page for internships.\n' +
        '• Start bullets with strong action verbs (Built, Led, Optimized).\n' +
        '• Quantify impact (e.g., reduced build time by 35%).\n' +
        '• Tailor keywords to the job description.'
      )
    }
    if (lower.includes('interview')) {
      return (
        'Interview prep plan:\n' +
        '1) Review core data structures and algorithms.\n' +
        '2) Practice 10–15 behavioral stories using STAR.\n' +
        '3) Build a small project and be ready to discuss decisions.\n' +
        '4) Do 3–5 mock interviews and reflect on feedback.'
      )
    }
    if (lower.includes('internship') || lower.includes('apply')) {
      return (
        'To boost internship applications:\n' +
        '• Target roles that match your projects and coursework.\n' +
        '• Reach out to 3–5 employees for referrals weekly.\n' +
        '• Customize your resume and intro for each role.\n' +
        '• Track applications in a simple spreadsheet to stay consistent.'
      )
    }
    return (
      'Got it! Here’s a helpful, general approach:\n' +
      '• Clarify your goal and constraints.\n' +
      '• Break the work into small, testable steps.\n' +
      '• Iterate quickly and gather feedback.\n' +
      '• I can tailor specifics if you share more context.'
    )
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">
      <Navbar />

      {/* Chat Container */}
      <div className="mx-auto max-w-5xl px-3 sm:px-6 pb-24">
        {/* Header / Title */}
        <div className="pt-6 pb-4 flex items-center justify-between">
          <h1 className="text-2xl sm:text-3xl font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            AI Assistant
          </h1>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900/60 backdrop-blur-xl shadow-2xl overflow-hidden">
          {/* Messages Area */}
          <div
            ref={scrollRef}
            className="h-[60vh] sm:h-[65vh] overflow-y-auto p-3 sm:p-6 space-y-4"
          >
            {messages.map((m) => (
              <MessageBubble key={m.id} role={m.role} content={m.content} time={formatTime(m.createdAt)} />
            ))}

            {isTyping && (
              <div className="flex items-start gap-3">
                <Avatar role="assistant" />
                <div className="bg-gray-800 border border-gray-700 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="border-t border-gray-800 bg-gray-900/80">
            <div className="p-3 sm:p-4">
              <div className="flex items-end gap-3">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={1}
                  placeholder="Ask about internships, career advice, interview tips..."
                  className="flex-1 resize-none max-h-40 rounded-xl bg-gray-800/80 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 px-4 py-3 text-sm sm:text-base placeholder-gray-400 text-white outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={!canSend}
                  className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-4 sm:px-5 py-3 font-medium transition-all ${
                    canSend
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-lg shadow-purple-500/20'
                      : 'bg-gray-800 text-gray-400 cursor-not-allowed border border-gray-700'
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 12h9m0 0l-3-3m3 3l-3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="hidden sm:inline">Send</span>
                </button>
              </div>
              <div className="pt-2 text-xs text-gray-400">
                Press Enter to send • Shift + Enter for a new line
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Avatar({ role }) {
  const isAssistant = role === 'assistant'
  return (
    <div
      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shadow ${
        isAssistant
          ? 'bg-gradient-to-r from-purple-500 to-pink-500'
          : 'bg-gradient-to-r from-blue-500 to-cyan-500'
      }`}
    >
      {isAssistant ? (
        <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M4 12h16M12 4v16" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ) : (
        <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 12a5 5 0 100-10 5 5 0 000 10zM4 20a8 8 0 1116 0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  )
}

function MessageBubble({ role, content, time }) {
  const isUser = role === 'user'
  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <Avatar role={role} />
      <div className={`max-w-[85%] sm:max-w-[70%]`}>        
        <div
          className={`rounded-2xl px-4 py-3 border text-[0.95rem] leading-relaxed whitespace-pre-wrap ${
            isUser
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-transparent'
              : 'bg-gray-800 text-gray-100 border-gray-700'
          }`}
        >
          {content}
        </div>
        <div className={`mt-1 text-[10px] sm:text-xs text-gray-400 ${isUser ? 'text-right' : 'text-left'}`}>{time}</div>
      </div>
    </div>
  )
}

export default AIAssistant
