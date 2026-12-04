
import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../Header";
import { FaShoppingCart } from "react-icons/fa";

function Cart() {
  const [cart, setCart] = useState([]);

  // Get products from JSON Server
  const getCart = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/cart"
      );

      setCart(response.data);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  useEffect(() => {
    getCart();
  }, []);

  // Delete product from cart
  const removeItem = async (id) => {
    try {
      await axios.delete(
        `http://localhost:3000/cart/${id}`
      );

      getCart();
      alert("Product removed from cart");
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  // Calculate total price
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity || 1),
    0
  );

 return (
  <>
    <Header />

      <div className="min-h-screen bg-linear-to-b from-[#55554F] via-[#302C23] to-[#1A1A1A] text-[#EAEAEA] px-5 py-10">

      <div className="max-w-7xl mx-auto px-4 mt-10 pb-12">

        {/* Heading */}
        <div className="text-center mb-10">

          <span className="inline-block bg-[#3A3328]/70 backdrop-blur-xl text-[#D4C16A] border border-[#B8A15A]/40 px-4 py-2 rounded-full text-sm font-bold mb-4">
            YOUR SELECTED COMPONENTS
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#EAEAEA]">
            My <span className="text-[#B8A15A]">Cart</span>
          </h2>

          <div className="w-20 h-1 bg-[#B7FF3C] rounded-full mx-auto mt-5"></div>

        </div>

        {cart.length === 0 ? (

          /* Empty Cart */
          <div className="max-w-xl mx-auto bg-[#1A1A1A]/80 backdrop-blur-2xl border border-[#B8A15A]/30 rounded-3xl shadow-2xl p-10 text-center">

            <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-[#3A3328]/70 border border-[#B8A15A]/30 flex items-center justify-center">
              <FaShoppingCart className="text-4xl text-[#D4C16A]" />
            </div>

            <h4 className="text-2xl font-bold text-[#EAEAEA] mb-3">
              Your Cart is Empty
            </h4>

            <p className="text-gray-400">
              Looks like you haven't added any PC components yet.
            </p>

          </div>

        ) : (

          <>
            {/* Cart Products */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

              {cart.map((item) => (

                <div key={item.id}>

                  <div className="h-full flex flex-col bg-[#1A1A1A]/80 backdrop-blur-2xl border border-[#B8A15A]/25 rounded-2xl shadow-xl shadow-black/30 overflow-hidden hover:border-[#B7FF3C]/50 hover:-translate-y-1 hover:shadow-2xl transition duration-300">

                    {/* Product Image */}
                    <div className="bg-[#3A3328]/40 border-b border-[#B8A15A]/20 p-4">

                      <img
                        src={item.image}
                        className="w-full h-50 object-contain rounded-xl"
                        alt={item.name}
                      />

                    </div>

                    {/* Product Details */}
                    <div className="p-5 flex flex-col flex-1">

                      <h5 className="text-xl font-bold text-[#EAEAEA] mb-3">
                        {item.name}
                      </h5>

                      <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">
                        {item.description}
                      </p>

                      {/* Price */}
                      <h5 className="text-xl font-extrabold text-[#B7FF3C] mb-3">
                        ₹{Number(item.price).toLocaleString("en-IN")}
                      </h5>

                      {/* Quantity */}
                      <p className="text-gray-300 text-sm mb-5">
                        Quantity:
                        <span className="ml-2 text-[#D4C16A] font-bold">
                          {item.quantity || 1}
                        </span>
                      </p>

                      {/* Remove Button */}
                      <button
                        className="w-full bg-red-950/50 border border-red-500/30 hover:bg-red-600 hover:border-red-500 text-red-400 hover:text-white font-bold px-5 py-3 rounded-xl transition duration-300"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove Item
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            {/* Cart Total */}
            <div className="mt-10 bg-[#1A1A1A]/80 backdrop-blur-2xl border border-[#B8A15A]/30 rounded-2xl p-6 md:p-8 shadow-xl shadow-black/30">

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

                <div>
                  <p className="text-gray-400 text-sm mb-2">
                    Total Cart Value
                  </p>

                  <h3 className="text-3xl md:text-4xl font-extrabold text-[#B7FF3C]">
                    ₹{total.toLocaleString("en-IN")}
                  </h3>
                </div>

                <div className="bg-[#3A3328]/60 border border-[#B8A15A]/30 rounded-xl px-5 py-3 text-center">
                  <p className="text-gray-400 text-xs mb-1">
                    Total Products
                  </p>

                  <p className="text-xl font-bold text-[#D4C16A]">
                    {cart.length}
                  </p>
                </div>

              </div>

            </div>
          </>
        )}

      </div>
    </div>
  </>
);
}

export default Cart;
