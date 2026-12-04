
import React from 'react'

function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="flex flex-wrap gap-3 mb-8">

      {categories.map(category => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-5 py-2.5 rounded-xl font-semibold border backdrop-blur-xl transition duration-300 ${
            selectedCategory === category
              ? 'bg-[#B7FF3C] text-[#121212] border-[#B7FF3C] shadow-lg shadow-[#B7FF3C]/10'
              : 'bg-[#1A1A1A]/80 text-[#D4C16A] border-[#B8A15A]/30 hover:bg-[#3A3328]/80 hover:border-[#B7FF3C]/50 hover:text-[#B7FF3C]'
          }`}
        >
          {category}
        </button>
      ))}

    </div>
  )
}

export default CategoryFilter
