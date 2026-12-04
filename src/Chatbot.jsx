
import React, { useState } from 'react'
import { generateResponse } from './Services/geminiapi'
import { FaRobot, FaPaperPlane, FaTimes } from 'react-icons/fa'

function Chatbot({ setchatbot }) {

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

        <div className="fixed top-25 right-5 z-[9999] w-[500px] h-[calc(100vh-95px)] max-w-[calc(100vw-24px)] bg-gradient-to-br from-[#111810] via-[#24251D] to-[#101010] rounded-3xl shadow-2xl p-3 flex flex-col overflow-hidden border border-[#B8A15A]/30">

            {/* Background Glow Effects */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#B7FF3C]/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="absolute bottom-0 -left-20 w-64 h-64 bg-[#B8A15A]/10 rounded-full blur-[100px] pointer-events-none"></div>


            {/* Inner Container */}
            <div className="relative z-10 w-full h-full flex flex-col">

                {/* Heading */}
                <div className="text-center py-4 shrink-0">

                    <h1 className="text-2xl md:text-3xl font-extrabold text-[#EAEAEA] tracking-wide">
                        AI <span className="text-[#B7FF3C]">Chatbot</span>
                    </h1>

                    <p className="text-gray-400 mt-2 text-sm">
                        Your smart companion for building the perfect PC.
                    </p>

                    <div className="w-20 h-1 bg-[#B7FF3C] rounded-full mx-auto mt-3 shadow-[0_0_12px_#B7FF3C]"></div>

                    {/* Close Button */}
                        <button
                            onClick={()=>setchatbot(false)}
                            className="ml-2 p-2 rounded-xl bg-[#6e8a3e] text-black  hover:bg-[#B7FF3C] transition duration-300 absolute z-10 right-2 top-4 active:scale-95"
                            title="Close chatbot"
                            aria-label="Close chatbot"
                        >
                            <FaTimes className="text-lg" />
                        </button>

                </div>


                {/* Chat Container */}
                <div className="flex-1 min-h-0 flex flex-col bg-[#20251D]/70 backdrop-blur-2xl border border-[#B8A15A]/30 rounded-3xl shadow-2xl overflow-hidden">


                    {/* Chat Header */}
                    <div className="bg-[#3A3328]/50 backdrop-blur-xl border-b border-[#B8A15A]/30 px-5 py-4 flex items-center gap-3 shrink-0">

                        <div className="bg-[#B7FF3C]/10 text-[#B7FF3C] border border-[#B7FF3C]/20 p-3 rounded-xl">
                            <FaRobot className="text-2xl" />
                        </div>

                        <div>
                            <h2 className="font-bold text-lg text-[#EAEAEA]">
                                PC Builder Assistant
                            </h2>

                            <p className="text-[#B8A15A] text-xs">
                                Powered by Gemini AI
                            </p>
                        </div>

                        <div className="ml-auto flex items-center gap-2 text-sm text-[#B7FF3C]">
                            <span className="w-2 h-2 bg-[#B7FF3C] rounded-full animate-pulse"></span>
                            Online
                        </div>


                    </div>


                    {/* Messages */}
                    <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-5 bg-gradient-to-b from-[#171C16]/90 via-[#202019]/90 to-[#151515]/90 backdrop-blur-xl">

                        {chats.length === 0 && (

                            <div className="h-full flex flex-col items-center justify-center text-center">

                                <div className="bg-[#B7FF3C]/10 border border-[#B8A15A]/30 text-[#B7FF3C] p-6 rounded-full mb-5 shadow-[0_0_30px_rgba(183,255,60,0.08)]">
                                    <FaRobot className="text-5xl" />
                                </div>

                                <h3 className="text-xl font-bold text-[#EAEAEA]">
                                    Hello! How can I help you?
                                </h3>

                                <p className="text-gray-400 text-sm mt-3 max-w-sm">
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
                                            ? 'bg-[#B7FF3C] text-[#121212] font-medium rounded-br-sm shadow-[#B7FF3C]/10'
                                            : 'bg-[#34352B]/80 backdrop-blur-xl border border-[#B8A15A]/30 text-[#EAEAEA] rounded-bl-sm'
                                    }`}
                                >
                                    {chat.text}
                                </div>

                            </div>

                        ))}


                        {loading && (

                            <div className="flex justify-start">

                                <div className="bg-[#34352B]/80 backdrop-blur-xl border border-[#B8A15A]/30 text-[#B7FF3C] px-4 py-3 rounded-xl text-sm flex items-center gap-3">

                                    <span className="w-4 h-4 border-2 border-[#B7FF3C] border-t-transparent rounded-full animate-spin"></span>

                                    Gemini is thinking...

                                </div>

                            </div>

                        )}

                    </div>


                    {/* Input Area */}
                    <div className="shrink-0 p-4 bg-[#29271F]/90 backdrop-blur-xl border-t border-[#B8A15A]/30">

                        <div className="flex gap-3">

                            <input
                                type="text"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask something about PC building..."
                                className="flex-1 min-w-0 bg-[#121510]/90 border border-[#B8A15A]/30 rounded-xl px-4 py-3 text-[#EAEAEA] placeholder-gray-500 outline-none focus:border-[#B7FF3C] focus:ring-2 focus:ring-[#B7FF3C]/20 transition duration-300"
                            />

                            <button
                                onClick={handleSend}
                                disabled={loading || !message.trim()}
                                className="bg-[#B7FF3C] hover:bg-[#D4FF78] text-[#121212] px-5 rounded-xl font-bold flex items-center gap-2 transition duration-300 shadow-lg shadow-[#B7FF3C]/10 disabled:bg-[#4A4030] disabled:text-gray-400 disabled:cursor-not-allowed"
                            >
                                <FaPaperPlane />
                                <span className="hidden sm:block active:scale-90">Send</span>
                            </button>

                        </div>

                        <p className="text-center text-[#B8A15A] text-xs mt-3">
                            PC_Builder AI Assistant
                        </p>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Chatbot
