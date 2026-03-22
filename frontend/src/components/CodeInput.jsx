import { useState } from "react";
import api from "../services/api";

function CodeInput({ setResult }) {
  const [code, setCode] = useState("");

  const analyzeCode = async () => {
  console.log("Button clicked");

  if (!setResult) {
    console.log("setResult is undefined ❌");
    return;
  }

  try {
    const response = await api.post("/debug", { code });
    setResult(response.data);
  } catch (error) {
    console.error("Error analyzing code:", error);
  }
};

  return (
    <div style={{ padding: "20px" }}>
      <textarea
        rows="10"
        style={{
          width: "100%",
          padding: "10px",
          display: "block"
        }}
        placeholder="Paste your code here..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <button
        onClick={analyzeCode}
        style={{
          marginTop: "15px",
          padding: "12px 24px",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        Analyze Code
      </button>
    </div>
  );
}

export default CodeInput;