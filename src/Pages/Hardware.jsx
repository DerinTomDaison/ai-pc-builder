import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import HardwareCard from '../Components/HardwareCard'
import CategoryFilter from '../Components/CategoryFilter'
import { fetchHardware } from '../Redux/Slice/hardwareSlice'
import Header from '../Header'

function Hardware() {

  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = [
    'All',
    'Processor',
    'Graphics Card',
    'RAM',
    'Motherboard',
    'Storage',
    'Power Supply',
    'Cabinet',
    'CPU Cooler'
  ]

  const dispatch = useDispatch()

  const { products } = useSelector(
    state => state.hardwareReducer
  )

  useEffect(() => {
    dispatch(fetchHardware())
  }, [dispatch])

  const filteredProducts = products.filter(product => {
    return (
      selectedCategory === 'All' ||
      product.category === selectedCategory
    )
  })

  return (
    <>
      <Header />

      <div className="min-h-screen bg-linear-to-b from-[#55554F] via-[#302C23] to-[#1A1A1A] text-[#EAEAEA] px-5 py-10">

        <div className="max-w-9xl mx-auto px-4 mt-10 pb-12">

          {/* Heading */}
          <div className="text-center mb-10">

            <span className="inline-block bg-[#3A3328]/70 backdrop-blur-xl text-[#D4C16A] border border-[#B8A15A]/40 px-4 py-2 rounded-full text-sm font-bold mb-4">
              EXPLORE PC PARTS
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#EAEAEA]">
              Hardware <span className="text-[#B8A15A]">Components</span>
            </h2>

            <p className="text-gray-400 mt-3">
              Explore hardware components for your perfect PC build.
            </p>

            <div className="w-20 h-1 bg-[#B7FF3C] rounded-full mx-auto mt-5"></div>

          </div>

          {/* Categories */}
          <div className="bg-[#1A1A1A]/80 backdrop-blur-2xl border border-[#B8A15A]/30 rounded-2xl shadow-xl shadow-black/30 p-5 mb-8">

            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />

          </div>

          {/* Products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

            {filteredProducts.map(product => (
              <HardwareCard
                key={`${product.category}-${product.id}`}
                product={product}
              />
            ))}

          </div>

          {/* No Products Found */}
          {filteredProducts.length === 0 && (
            <div className="max-w-xl mx-auto mt-10 bg-[#1A1A1A]/80 backdrop-blur-2xl border border-[#B8A15A]/30 rounded-3xl shadow-2xl p-10 text-center">

              <h4 className="text-2xl font-bold text-[#EAEAEA] mb-3">
                No Products Found
              </h4>

              <p className="text-gray-400">
                Try selecting a different category.
              </p>

            </div>
          )}

        </div>

      </div>
    </>
  )
}

export default Hardware