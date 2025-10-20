import React, { useState } from "react";
import axios from "axios";

export default function UploadBox() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);



const handleUpload = async () => {
  if (!file) return alert("Please select an image!");
  setLoading(true);

  const formData = new FormData();
  formData.append("image", file); // must match 'image' in Flask

  try {
    const res = await axios.post("http://127.0.0.1:5001/extract-text", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    
    console.log("OCR Response:", res.data);
    setResult(res.data.text); // text returned from Flask
  } catch (err) {
    console.error(err);
    alert("Error processing image.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>🧠 AI Note Explainer</h2>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <br />
      <button onClick={handleUpload} disabled={loading} style={{ marginTop: "10px" }}>
        {loading ? "Processing..." : "Upload & Explain"}
      </button>
      {/* <pre style={{ textAlign: "left", marginTop: "20px" }}>{result}</pre> */}
      <div
  style={{
    textAlign: "left",
    marginTop: "20px",
    maxHeight: "300px",    // limits height
    overflowY: "auto",     // makes it scrollable vertically
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    backgroundColor: "#f9f9f9",
    whiteSpace: "pre-wrap", // preserves line breaks and wraps text
  }}
>
  {result.split('\n').map((line, index) => (
    <span key={index}>{line}<br /></span>
  ))}
</div>

    </div>
  );
}
