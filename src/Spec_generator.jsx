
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
      // Send the prompt to our Cloudflare Worker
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

      // Convert the response into JSON
      const data = await response.json();

      // Check whether image generation was successful
      if (!response.ok || !data.success || !data.result?.image) {
        throw new Error(
          data.errors?.[0]?.message ||
          data.error ||
          "Image generation failed"
        );
      }

      // Display the generated image
      setImage(`data:image/jpeg;base64,${data.result.image}`);

    } catch (err) {
      console.error("Image generation error:", err);
      setError(err.message || "Something went wrong");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "750px",
        margin: "50px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>FLUX AI Image Generator</h1>

      <p>Enter a description of the PC you want to generate:</p>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows="5"
        style={{
          width: "100%",
          padding: "12px",
          boxSizing: "border-box",
          fontSize: "15px",
        }}
      />

      <button
        onClick={generateImage}
        disabled={loading || !prompt.trim()}
        style={{
          marginTop: "15px",
          padding: "12px 25px",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Generating Image..." : "Generate PC Image"}
      </button>

      {loading && <p>Please wait. Image generation may take a little time.</p>}

      {error && (
        <p style={{ color: "red" }}>
          Error: {error}
        </p>
      )}

      {image && (
        <div style={{ marginTop: "25px" }}>
          <h2>Generated Image</h2>

          <img
            src={image}
            alt="AI generated PC"
            style={{
              width: "100%",
              borderRadius: "12px",
              display: "block",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default App;
