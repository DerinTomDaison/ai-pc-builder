
import { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState(
    "A photorealistic professional desktop PC with a white cabinet, elegant design, glass side panel and subtle RGB lighting, studio product photography"
  );

  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateImage = async () => {
    setLoading(true);
    setError("");
    setImage("");

    try {
      const response = await fetch(
        "https://api-check.derintomdaison22.workers.dev/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ prompt }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success || !data.result?.image) {
        throw new Error(
          data.errors?.[0]?.message ||
          data.error ||
          "Image generation failed"
        );
      }

      setImage(`data:image/jpeg;base64,${data.result.image}`);

    } catch (err) {
      console.error("Image generation error:", err);
      setError(err.message || "Something went wrong");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EC] text-stone-900 px-5 py-12">

      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">

          <span className="inline-block bg-emerald-100 text-emerald-800 border border-emerald-200 px-4 py-2 rounded-full text-sm font-bold mb-5">
            AI POWERED PC DESIGN
          </span>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-stone-900">
            FLUX AI <span className="text-emerald-700">Image Generator</span>
          </h1>

          <p className="text-stone-500 mt-4 text-sm md:text-base">
            Bring your dream PC build to life with AI-generated images.
          </p>

          <div className="w-20 h-1 bg-emerald-600 rounded-full mx-auto mt-6"></div>
        </div>

        {/* Generator Card */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5 md:p-8 shadow-xl shadow-stone-300/30">

          <label className="block text-stone-900 font-bold mb-3">
            Describe Your Dream PC
          </label>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows="5"
            placeholder="Describe the PC you want to generate..."
            className="w-full bg-[#FAF9F5] border border-stone-300 rounded-xl p-4 text-stone-800 placeholder-stone-400 outline-none resize-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition duration-300"
          />

          {/* Generate Button */}
          <button
            onClick={generateImage}
            disabled={loading || !prompt.trim()}
            className="mt-5 w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-stone-300 disabled:text-stone-500 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-900/15 transition duration-300"
          >
            {loading ? "Generating Image..." : "Generate PC Image"}
          </button>

          {/* Loading */}
          {loading && (
            <div className="mt-6 text-center">
              <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

              <p className="text-emerald-700 mt-3 text-sm font-medium">
                Please wait. Your PC design is being generated...
              </p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-5 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
              Error: {error}
            </div>
          )}

          {/* Generated Image */}
          {image && (
            <div className="mt-8">

              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-stone-900">
                  Generated Image
                </h2>

                <span className="text-xs bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-full font-semibold">
                  Generated Successfully
                </span>
              </div>

              <div className="bg-[#FAF9F5] border border-stone-200 rounded-xl p-2 overflow-hidden">
                <img
                  src={image}
                  alt="AI generated PC"
                  className="w-full rounded-lg block"
                />
              </div>

            </div>
          )}

        </div>

        <p className="text-center text-stone-400 text-xs mt-8">
          Powered by FLUX AI · PC_Builder
        </p>

      </div>
    </div>
  );
}

export default App;
