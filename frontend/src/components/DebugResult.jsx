function DebugResult({ result }) {
  if (!result) return null;

  return (
    <div style={{ marginTop: "30px" }}>
      
      <div style={cardStyle}>
        <h3 style={titleStyle}>🚨 Detected Issue</h3>
        <p style={textStyle}>
          {result.issue}
        </p>
      </div>

      <div style={cardStyle}>
        <h3 style={titleStyle}>📖 Explanation</h3>
        <p style={textStyle}>
          {result.explanation}
        </p>
      </div>

      <div style={cardStyle}>
        <h3 style={titleStyle}>✅ Suggested Fix</h3>
        <pre style={codeStyle}>
          {result.fix}
        </pre>
      </div>

    </div>
  );
}

const cardStyle = {
  backgroundColor: "#ffffff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  marginBottom: "20px"
};

const textStyle = {
  lineHeight: "1.6",
  color: "#444",
  maxHeight: "150px",
  overflow: "auto"
};

const titleStyle = {
  marginBottom: "10px",
  color: "#2563eb"
};

const codeStyle = {
  backgroundColor: "#f4f4f4",
  padding: "10px",
  borderRadius: "6px",
  overflowX: "auto"
};

export default DebugResult;