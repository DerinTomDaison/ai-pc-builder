
import React from 'react'
import Header from '../Header'

function HardwareCard({ product }) {
  return (
    <>
    
    <div className="h-full flex flex-col bg-[#1A1A1A]/80 backdrop-blur-2xl border border-[#B8A15A]/25 rounded-2xl shadow-xl shadow-black/30 overflow-hidden hover:border-[#B7FF3C]/50 hover:-translate-y-1 hover:shadow-2xl transition duration-300">

      {/* Product Image */}
      <div className="bg-[#3A3328]/40 border-b border-[#B8A15A]/20 p-4">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-contain rounded-xl"
        />

      </div>

      {/* Product Details */}
      <div className="p-5 flex flex-col flex-1">

        <p className="text-[#D4C16A] font-semibold text-sm mb-2">
          {product.brand}
        </p>

        <h3 className="text-lg font-bold text-[#EAEAEA] mt-1">
          {product.name}
        </h3>

        <p className="text-gray-400 text-sm mt-2">
          {product.category}
        </p>

        {/* Price */}
        <h2 className="text-xl font-extrabold text-[#B7FF3C] mt-4">
          ${product.price}
        </h2>

        {/* Amazon Button */}
        {product.amazonLink && (
          <a
            href={product.amazonLink}
            target="_blank"
            rel="noreferrer"
            className="block text-center bg-[#B7FF3C] text-[#121212] font-bold py-3 rounded-xl mt-5 hover:bg-[#D4FF78] shadow-lg shadow-[#B7FF3C]/10 transition duration-300"
          >
            View on Amazon
          </a>
        )}

      </div>

    </div>
</>
   
  )
}

export default HardwareCard
