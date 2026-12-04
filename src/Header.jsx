
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  FaRobot,
  FaShoppingCart,
  FaUserCircle,
  FaDesktop,
  FaMicrochip
} from 'react-icons/fa'
import Chatbot from './Chatbot';

function Header() {

  const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));

  const [showLogout, setShowLogout] = useState(false);
  const [chatbot,setchatbot]=useState(false)

  const navigate = useNavigate();

  // Logout functionality
  const handleLogout = () => {
    sessionStorage.removeItem("currentUser");
    setShowLogout(false);
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#161613]/95 backdrop-blur-2xl border-b border-[#B8A15A]/30 shadow-xl shadow-black/30 px-5 md:px-10 py-5">

    <div className="max-w-7xl mx-auto flex items-center justify-between gap-5">

      {/* Logo */}
      <Link to="/specgenerator" className="flex items-center gap-3 shrink-0 group">

        <div className="bg-linear-to-br from-[#B7FF3C] to-[#8DBF25] text-[#121212] p-3 rounded-2xl shadow-lg shadow-[#B7FF3C]/10 group-hover:scale-105 transition duration-300">
          <FaDesktop className="text-3xl" />
        </div>

        <div>
          <span className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#EAEAEA]">
            PC<span className="text-[#B8A15A]">_Forge</span>
          </span>
          <p className="text-[10px] md:text-xs tracking-[3px] font-semibold text-gray-400 mt-0.5">
            BUILD YOUR DREAM PC
          </p>
        </div>

      </Link>

      {/* Navigation Items */}
      <div className="flex items-center gap-2 md:gap-4 lg:gap-6">

        {/* Components */}
        <Link
          to="/components"
          className="hidden sm:flex items-center gap-2 text-gray-300 font-semibold px-3 py-3 rounded-xl hover:bg-[#3A3328]/70 hover:text-[#B7FF3C] transition duration-300"
        >
          <FaMicrochip className="text-xl text-[#B8A15A]" />
          <span>Components</span>
        </Link>

        {/* Prebuilt */}
        <Link
          to="/prebuilt"
          className="hidden sm:flex items-center gap-2 text-gray-300 font-semibold px-3 py-3 rounded-xl hover:bg-[#3A3328]/70 hover:text-[#B7FF3C] transition duration-300"
        >
          <FaDesktop className="text-xl text-[#B8A15A]" />
          <span>Prebuilt</span>
        </Link>

        {/* Cart */}
        <Link
          to="/cart"
          className="flex items-center gap-2 bg-[#3A3328]/70 border border-[#B8A15A]/30 text-[#EAEAEA] px-4 py-3 rounded-xl font-semibold hover:bg-[#B8A15A] hover:text-[#121212] hover:border-[#B8A15A] transition duration-300 shadow-md"
        >
          <FaShoppingCart className="text-xl" />
          <span className="hidden sm:block">Cart</span>
        </Link>

        {/* Chatbot */}
        <button
          onClick={()=>setchatbot(!chatbot)}
          className="flex items-center gap-2 bg-linear-to-r from-[#B7FF3C] to-[#D4FF78] text-[#121212] px-4 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-[#B7FF3C]/20 hover:scale-105 transition duration-300 active:scale-90"
        >
          <FaRobot className="text-xl" />
          <span className="hidden sm:block">Chatbot</span>
        </button>
        {chatbot && (
          <>
          <Chatbot setchatbot={setchatbot}/>
          </>
        )}

        {/* User Profile and Logout Dropdown */}
        <div className="relative flex items-center gap-3 border-l border-[#B8A15A]/30 pl-4 md:pl-6">

          <div className="bg-[#3A3328]/70 border border-[#B8A15A]/30 p-2 rounded-full">
            <FaUserCircle className="text-3xl text-[#D4C16A]" />
          </div>

          <div className="hidden sm:block">

            <p className="text-xs text-gray-400 mb-1">
              Welcome back,
            </p>

            <button
              onClick={() => setShowLogout(!showLogout)}
              className="text-sm md:text-base font-bold text-[#EAEAEA] hover:text-[#B7FF3C] cursor-pointer transition duration-300"
            >
              {currentUser?.name}
            </button>

            {/* Logout Dropdown */}
            {showLogout && (
              <div className="absolute -right-10 top-14 mt-3 w-40 bg-[#242119]/95 backdrop-blur-2xl shadow-2xl rounded-xl border border-[#B8A15A]/30 z-50 overflow-hidden">

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 text-left px-4 py-3 text-red-400 hover:bg-red-950/40 font-semibold transition duration-200"
                >
                  Logout
                </button>

              </div>
            )}

          </div>

        </div>

      </div>

    </div>

  </nav>
  )
}

export default Header
