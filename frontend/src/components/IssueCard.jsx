function IssueCard({ issue }) {
  return (
    <div
      style={{
        padding: "10px",
        margin: "10px",
        backgroundColor: "white",
        border: "1px solid #ddd",
        borderRadius: "6px"
      }}
    >
      <h4>{issue.title}</h4>
      <p>{issue.description}</p>
    </div>
  );
}

export default IssueCard;