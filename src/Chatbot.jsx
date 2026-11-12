
import React, { useState } from 'react'
import { generateResponse } from './Services/geminiapi'
import { FaRobot, FaPaperPlane } from 'react-icons/fa'

function Chatbot() {

    const [message, setMessage] = useState('')
    const [chats, setChats] = useState([])
    const [loading, setLoading] = useState(false)

    const handleSend = async () => {

        if (!message.trim()) return

        const userMessage = message

        setChats(prev => [...prev, {
            role: 'user',
            text: userMessage
        }])

        setMessage('')
        setLoading(true)
        console.log(chats)
        console.log(message)

        try {
            const result = await generateResponse(userMessage)

            setChats(prev => [...prev, {
                role: 'assistant',
                text: result
            }])

        } catch (error) {
            console.error(error)

            setChats(prev => [...prev, {
                role: 'assistant',
                text: 'Something went wrong. Please try again.'
            }])

        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#18181B] text-white px-4 py-10">

            <div className="max-w-4xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-8">

                    <span className="inline-flex items-center gap-2 bg-orange-500/10 text-orange-400 border border-orange-500/20 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                        <FaRobot />
                        PC BUILDER AI ASSISTANT
                    </span>

                    <h1 className="text-3xl md:text-5xl font-extrabold">
                        AI <span className="text-orange-500">Chatbot</span>
                    </h1>

                    <p className="text-zinc-400 mt-4 text-sm md:text-base">
                        Your smart companion for building the perfect PC.
                    </p>

                </div>

                {/* Chat Container */}
                <div className="bg-[#27272A] border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden">

                    {/* Chat Header */}
                    <div className="bg-[#202024] border-b border-zinc-700 px-5 py-4 flex items-center gap-3">

                        <div className="bg-orange-500/15 text-orange-400 p-3 rounded-xl">
                            <FaRobot className="text-2xl" />
                        </div>

                        <div>
                            <h2 className="font-bold text-lg">PC Builder Assistant</h2>
                            <p className="text-zinc-400 text-xs">
                                Powered by Gemini AI
                            </p>
                        </div>

                        <div className="ml-auto flex items-center gap-2 text-sm text-green-400">
                            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                            Online
                        </div>

                    </div>

                    {/* Messages */}
                    <div className="h-105 overflow-y-auto p-5 space-y-5 bg-[#1F1F23]">

                        {chats.length === 0 && (
                            <div className="h-full flex flex-col items-center justify-center text-center">

                                <div className="bg-orange-500/10 border border-orange-500/20 text-orange-400 p-6 rounded-full mb-5">
                                    <FaRobot className="text-5xl" />
                                </div>

                                <h3 className="text-xl font-bold text-white">
                                    Hello! How can I help you?
                                </h3>

                                <p className="text-zinc-400 text-sm mt-3 max-w-sm">
                                    Ask me about processors, graphics cards, RAM, PC components or building your dream PC.
                                </p>

                            </div>
                        )}

                        {chats.map((chat, index) => (
                            <div
                                key={index}
                                className={`flex ${
                                    chat.role === 'user'
                                        ? 'justify-end'
                                        : 'justify-start'
                                }`}
                            >

                                <div
                                    className={`p-4 rounded-2xl max-w-[85%] text-sm leading-relaxed shadow-md whitespace-pre-wrap wrap-break-word ${
                                        chat.role === 'user'
                                            ? 'bg-orange-600 text-white rounded-br-sm'
                                            : 'bg-[#3F3F46] border border-zinc-600 text-zinc-100 rounded-bl-sm'
                                    }`}
                                >
                                    {chat.text}
                                </div>

                            </div>
                        ))}

                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-[#3F3F46] border border-zinc-600 text-orange-400 px-4 py-3 rounded-xl text-sm flex items-center gap-3">

                                    <span className="w-4 h-4 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></span>

                                    Gemini is thinking...
                                </div>
                            </div>
                        )}

                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-[#27272A] border-t border-zinc-700">

                        <div className="flex gap-3">

                            <input
                                type="text"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask something about PC building..."
                                className="flex-1 min-w-0 bg-[#18181B] border border-zinc-600 rounded-xl px-4 py-3 text-white placeholder-zinc-500 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition duration-300"
                            />

                            <button
                                onClick={handleSend}
                                disabled={loading || !message.trim()}
                                className="bg-orange-600 hover:bg-orange-700 text-white px-5 rounded-xl font-semibold flex items-center gap-2 transition duration-300 disabled:bg-zinc-600 disabled:text-zinc-400 disabled:cursor-not-allowed"
                            >
                                <FaPaperPlane />
                                <span className="hidden sm:block">Send</span>
                            </button>

                        </div>

                        <p className="text-center text-zinc-500 text-xs mt-3">
                            PC_Builder AI Assistant
                        </p>

                    </div>

                </div>

            </div>
        </div>
    )
}

export default Chatbot
