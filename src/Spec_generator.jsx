
import { useState } from "react";
import Header from "./Header";
import { generateResponse } from "./Services/geminiapi";

function App() {

  // User preferences
  const [formData, setFormData] = useState({
    budget: "",
    purpose: "",
    performance: "Balanced",
    processorPreference: "No preference",
    additionalSuggestions: ""
  });

  // Image generation states
  const [image, setImage] = useState("");
  const [imageLoading, setImageLoading] = useState(false);
  const [imageError, setImageError] = useState("");

  // Specification generation states
  const [specifications, setSpecifications] = useState(null);
  const [specLoading, setSpecLoading] = useState(false);
  const [specError, setSpecError] = useState("");

  // Handle form selections
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Convert Gemini response into a JavaScript object
  const parseSpecifications = (response) => {

    if (typeof response !== "string" || !response.trim()) {
      throw new Error("Gemini returned an empty response");
    }

    // Remove Markdown code fences
    const cleanedResponse = response
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    // Extract JSON object
    const start = cleanedResponse.indexOf("{");
    const end = cleanedResponse.lastIndexOf("}");

    if (start === -1 || end === -1) {
      throw new Error("Gemini did not return valid JSON");
    }

    return JSON.parse(cleanedResponse.substring(start, end + 1));
  };

  // Generate PC image and specifications
  const handleGenerate = async (e) => {
    e.preventDefault();

    // Reset previous results
    setImage("");
    setSpecifications(null);
    setImageError("");
    setSpecError("");

    setImageLoading(true);
    setSpecLoading(true);

    // Prompt for FLUX
    const imagePrompt = `
      Generate a photorealistic professional desktop PC.

      Budget: ${formData.budget}.
      Intended purpose: ${formData.purpose}.
      Performance preference: ${formData.performance}.
      Processor preference: ${formData.processorPreference}.
      Additional suggestions: ${formData.additionalSuggestions || "No additional suggestions"}.

      Create a visually appealing PC design suitable for these preferences.
      Consider the additional suggestions when designing the cabinet.

      Show the complete desktop PC cabinet with realistic hardware details,
      professional product photography, high quality textures,
      realistic lighting and sharp focus.
    `;

    // Prompt for Gemini
    const specPrompt = `
      You are an expert PC building assistant.

      Recommend a desktop PC configuration based on these user preferences:

      Budget: ${formData.budget}
      Purpose: ${formData.purpose}
      Performance: ${formData.performance}
      Processor Preference: ${formData.processorPreference}
      Additional Suggestions: ${formData.additionalSuggestions || "None"}

      Recommend these seven components:

      1. Processor
      2. GPU
      3. Motherboard
      4. RAM
      5. Storage
      6. PSU
      7. Cabinet

      Instructions:
      - Consider the user's budget and intended usage.
      - Select components suitable for the performance preference.
      - Follow the processor brand preference.
      - Consider additional suggestions wherever possible.
      - Recommend sensible components within the budget.
      - Calculate the approximate total price of all seven components in Indian Rupees (INR).
      - Make sure the estimated total is consistent with the recommended components.

      Return ONLY valid JSON using exactly these keys:

      {
        "processor": "Processor name",
        "gpu": "Graphics card name",
        "motherboard": "Motherboard name",
        "ram": "RAM specification",
        "storage": "Storage specification",
        "psu": "Power supply specification",
        "cabinet": "Cabinet specification",
        "estimatedTotal": "₹75,000"
      }

      Do not include Markdown formatting or explanations outside the JSON.
    `;

    // FLUX image generation
    const imageTask = async () => {
      try {
        const response = await fetch(
          "https://api-check.derintomdaison22.workers.dev/",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              prompt: imagePrompt
            })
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
        setImageError(err.message || "Image generation failed");

      } finally {
        setImageLoading(false);
      }
    };

    // Gemini specification generation
    const specTask = async () => {
      try {
        // Reuse friend's existing Gemini function
        const result = await generateResponse(specPrompt);

        console.log("Gemini specification response:", result);

        // Parse Gemini response
        const parsedSpecs = parseSpecifications(result);

        setSpecifications(parsedSpecs);

      } catch (err) {
        console.error("Specification generation error:", err);
        setSpecError(err.message || "Specification generation failed");

      } finally {
        setSpecLoading(false);
      }
    };

    // Run both requests simultaneously
    await Promise.allSettled([
      imageTask(),
      specTask()
    ]);
  };

  // Reusable select field
  const SelectField = ({ label, name, options }) => (
    <div>
      <label className="block text-[#D4C16A] font-semibold mb-2">
        {label}
      </label>

      <select
        name={name}
        value={formData[name]}
        onChange={handleChange}
        required
        className="w-full bg-[#121212]/80 border border-[#B8A15A]/30 rounded-xl p-3.5 text-[#EAEAEA] outline-none focus:border-[#B7FF3C] focus:ring-2 focus:ring-[#B7FF3C]/20 transition duration-300"
      >
        <option value="" disabled className="bg-[#1A1A1A]">
          Select {label}
        </option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
            className="bg-[#1A1A1A]"
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  
return (
  <>
    <Header />

    <div className="min-h-screen bg-linear-to-b from-[#55554F] via-[#302C23] to-[#1A1A1A] text-[#EAEAEA] px-5 py-12">

      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">

          <span className="inline-block bg-[#3A3328]/10 backdrop-blur-sm text-[#D4C16A] border border-[#B8A15A]/40 px-4 py-2 rounded-full text-sm font-bold mb-5 shadow-lg">
            AI POWERED PC BUILDER
          </span>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#EAEAEA]">
            AI <span className="text-[#B8A15A]">PC Builder</span>
          </h1>

          <p className="text-gray-300 mt-4 text-sm md:text-base font-medium">
            Tell us your requirements and let AI recommend and visualize your dream PC.
          </p>

          <div className="w-20 h-1 bg-[#B7FF3C] rounded-full mx-auto mt-6 shadow-md"></div>

        </div>

        {/* Configuration Form */}
        <div className="bg-[#1A1A1A]/80 backdrop-blur-2xl border border-[#B8A15A]/30 rounded-3xl p-5 md:p-8 shadow-2xl shadow-black/40">

          <h2 className="text-xl md:text-2xl font-bold text-[#EAEAEA] mb-2">
            Configure Your PC
          </h2>

          <p className="text-gray-400 text-sm mb-8">
            Tell us what you need. Our AI will recommend suitable components and generate a PC design.
          </p>

          <form onSubmit={handleGenerate}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <SelectField
                label="What's your budget?"
                name="budget"
                options={[
                  "Under ₹40,000",
                  "₹40,000 - ₹60,000",
                  "₹60,000 - ₹80,000",
                  "₹80,000 - ₹1,00,000",
                  "₹1,00,000 - ₹1,50,000",
                  "Above ₹1,50,000"
                ]}
              />

              <SelectField
                label="What will you mainly use the PC for?"
                name="purpose"
                options={[
                  "Gaming",
                  "Programming",
                  "Video Editing",
                  "Graphic Design",
                  "Office Work",
                  "Everyday Use",
                  "Streaming"
                ]}
              />

              <SelectField
                label="What performance do you prefer?"
                name="performance"
                options={[
                  "Basic",
                  "Balanced",
                  "High Performance",
                  "Extreme Performance"
                ]}
              />

              <SelectField
                label="Which processor brand do you prefer?"
                name="processorPreference"
                options={[
                  "AMD",
                  "Intel",
                  "No preference"
                ]}
              />

            </div>

            {/* Additional Suggestions */}
            <div className="mt-6">

              <label className="block text-[#D4C16A] font-semibold mb-2">
                Additional Suggestions (Optional)
              </label>

              <textarea
                name="additionalSuggestions"
                value={formData.additionalSuggestions}
                onChange={handleChange}
                rows="4"
                placeholder="Example: I prefer a white cabinet with RGB lighting, a quiet PC and future upgrade options..."
                className="w-full bg-[#121212]/80 border border-[#B8A15A]/30 rounded-xl p-4 text-[#EAEAEA] placeholder-gray-500 outline-none focus:border-[#B7FF3C] focus:ring-2 focus:ring-[#B7FF3C]/20 transition duration-300 resize-none"
              />

            </div>

            {/* Generate Button */}
            <button
              type="submit"
              disabled={imageLoading || specLoading}
              className="mt-8 w-full bg-[#B7FF3C] hover:bg-[#D4FF78] disabled:bg-[#4A4030] disabled:text-gray-400 disabled:cursor-not-allowed text-[#121212] font-bold py-3.5 rounded-xl shadow-lg shadow-[#B7FF3C]/10 transition duration-300"
            >
              {imageLoading || specLoading
                ? "Generating Your PC..."
                : "Generate My PC"}
            </button>

          </form>

          {/* Image Loading */}
          {imageLoading && (
            <div className="mt-6 text-center">
              <div className="w-10 h-10 border-4 border-[#B7FF3C] border-t-transparent rounded-full animate-spin mx-auto"></div>

              <p className="text-[#D4C16A] mt-3 text-sm font-medium">
                FLUX is generating your PC image...
              </p>
            </div>
          )}

          {/* Image Error */}
          {imageError && (
            <div className="mt-5 bg-red-950/50 border border-red-400/30 text-red-300 p-4 rounded-xl text-sm">
              Image Error: {imageError}
            </div>
          )}

          {/* Specification Loading */}
          {specLoading && (
            <div className="mt-8 text-center">

              <div className="w-10 h-10 border-4 border-[#B7FF3C] border-t-transparent rounded-full animate-spin mx-auto"></div>

              <p className="text-[#D4C16A] mt-3 text-sm font-medium">
                Gemini is preparing your PC specifications...
              </p>

            </div>
          )}

          {/* Specification Error */}
          {specError && (
            <div className="mt-5 bg-red-950/50 border border-red-400/30 text-red-300 p-4 rounded-xl text-sm">
              Specification Error: {specError}
            </div>
          )}

          {/* Generated Image and Recommended Specifications */}
          {(image || specifications) && (
            <div className="mt-10">

              <h2 className="text-xl md:text-2xl font-bold text-[#EAEAEA] mb-6">
                Your Recommended PC
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

                {/* Generated Image */}
                {image && (
                  <div>

                    <h3 className="text-lg font-bold text-[#EAEAEA] mb-4">
                      Your AI Generated PC
                    </h3>

                    <div className="bg-[#3A3328]/40 border border-[#B8A15A]/30 rounded-2xl p-2 overflow-hidden shadow-xl shadow-black/40">

                      <img
                        src={image}
                        alt="AI generated PC"
                        className="w-full h-[350px] object-contain rounded-xl block"
                      />

                    </div>

                  </div>
                )}

                {/* Recommended Specifications */}
                {specifications && (
                  <div className="bg-[#121212]/80 border border-[#B8A15A]/30 rounded-2xl p-5 md:p-7">

                    <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">

                      <h2 className="text-xl md:text-2xl font-bold text-[#EAEAEA]">
                        Recommended PC Specifications
                      </h2>

                      <span className="text-xs bg-[#B7FF3C]/10 text-[#B7FF3C] border border-[#B7FF3C]/30 px-3 py-1.5 rounded-full font-semibold">
                        Gemini AI
                      </span>

                    </div>

                    <div className="space-y-4">

                      {[
                        ["Processor", specifications.processor],
                        ["GPU", specifications.gpu],
                        ["Motherboard", specifications.motherboard],
                        ["RAM", specifications.ram],
                        ["Storage", specifications.storage],
                        ["PSU", specifications.psu],
                        ["Cabinet", specifications.cabinet]
                      ].map(([label, value]) => (

                        <div
                          key={label}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#B8A15A]/20 pb-3 last:border-0"
                        >

                          <span className="text-[#D4C16A] font-semibold">
                            {label}
                          </span>

                          <span className="text-[#EAEAEA] sm:text-right">
                            {value || "Not provided"}
                          </span>

                        </div>

                      ))}

                    </div>

                    {/* Estimated Total */}
                    <div className="mt-6 bg-[#3A3328]/40 border border-[#B8A15A]/30 rounded-xl p-4 flex justify-between items-center gap-3">

                      <span className="text-[#D4C16A] font-semibold">
                        Estimated Total
                      </span>

                      <span className="text-xl font-bold text-[#B7FF3C]">
                        {specifications.estimatedTotal || "Not provided"}
                      </span>

                    </div>

                    <p className="text-xs text-gray-400 mt-3">
                      Approximate price. Actual market prices may vary.
                    </p>

                  </div>
                )}

              </div>
            </div>
          )}

        </div>

        <p className="text-center text-[#B8A15A] text-xs font-semibold mt-8">
          Powered by FLUX AI & Gemini AI · PC_Builder
        </p>

      </div>
    </div>
  </>
);

}

export default App;
