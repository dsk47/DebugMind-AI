import { useState } from "react";
import CodeInput from "../components/CodeInput";
import DebugResult from "../components/DebugResult";


function Dashboard() {
  const [result, setResult] = useState(null);
  const [issues, setIssues] = useState([]);

  const updateResult = (data) => {
    setResult(data);

    setIssues([
      {
        title: "Bug detected",
        description: data.issue
      }
    ]);
  };

  return (
    <div style={{ 
      padding: "40px" ,
      maxwidth: "900px",
      margin: "auto",
      backgroundColor: "#f9fafb",
      borderRadius: "10px"
    }}>
      <h1 style={{ textAlign: "centre" }}> DebugMind AI 🧠</h1>
      <p style={{ textAlign: "centre", color: "gray" }}>AI Debugging Assistant</p>

      <CodeInput setResult={updateResult} />

      <DebugResult result={result} />

     
    </div>
  );
}

export default Dashboard;