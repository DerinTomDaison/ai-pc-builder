import React from 'react'

function Header() {
  return (
    <div>
       <nav className="bg-white shadow-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-end">
        <a
          href="/chatbot"
          className="text-blue-600 font-semibold hover:text-blue-800 transition"
        >
          🤖 Chatbot
        </a>
      </div>
    </nav>
    </div>
  )
}

export default Header
