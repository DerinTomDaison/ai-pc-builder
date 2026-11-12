
import React from 'react'
import { Link } from 'react-router-dom'
import {
  FaRobot,
  FaShoppingCart,
  FaUserCircle,
  FaDesktop,
  FaMicrochip
} from 'react-icons/fa'

function Header() {
  return (
    <nav className="bg-white border-b border-stone-200 shadow-sm px-5 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <div className="bg-emerald-700 text-white p-2.5 rounded-xl shadow-sm">
            <FaDesktop className="text-2xl" />
          </div>

          <span className="text-xl md:text-2xl font-extrabold tracking-tight text-stone-900">
            PC<span className="text-emerald-700">_Builder</span>
          </span>
        </Link>

        {/* Navigation Items */}
        <div className="flex items-center gap-3 md:gap-7">

          {/* Prebuilt */}
          <Link
            to="/prebuilt"
            className="hidden sm:flex items-center gap-2 text-stone-600 font-semibold hover:text-emerald-700 transition duration-300"
          >
            <FaDesktop className="text-emerald-700" />
            Prebuilt
          </Link>

          {/* Components */}
          <Link
            to="/components"
            className="hidden sm:flex items-center gap-2 text-stone-600 font-semibold hover:text-emerald-700 transition duration-300"
          >
            <FaMicrochip className="text-emerald-700" />
            Components
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="flex items-center gap-2 bg-stone-100 text-stone-800 px-3 md:px-4 py-2.5 rounded-lg font-semibold hover:bg-emerald-700 hover:text-white transition duration-300"
          >
            <FaShoppingCart className="text-lg" />
            <span className="hidden sm:block">Cart</span>
          </Link>

          {/* Chatbot */}
          <Link
            to="/chatbot"
            className="flex items-center gap-2 bg-emerald-700 text-white px-3 md:px-4 py-2.5 rounded-lg font-semibold hover:bg-emerald-800 transition duration-300 shadow-sm"
          >
            <FaRobot className="text-lg" />
            <span className="hidden sm:block">Chatbot</span>
          </Link>

          {/* User Profile */}
          <div className="flex items-center gap-2 border-l border-stone-200 pl-3 md:pl-5">
            <FaUserCircle className="text-3xl text-emerald-700" />
            <div className="hidden sm:block">
              <p className="text-xs text-stone-500">Welcome back</p>
              <p className="text-sm font-bold text-stone-900">Derin</p>
            </div>
          </div>

        </div>
      </div>
    </nav>
  )
}

export default Header
