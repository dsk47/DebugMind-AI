const analyzeCode = require("../services/analyzeCode");

exports.analyzeCode = async (req, res) => {
  try {
    const { code } = req.body;

    const result = await analyzeCode(code);

    // Since Groq returns text, not JSON → we send as plain response
    res.json({
      issue: result,
      explanation: result,
      fix: result
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      issue: "Groq API error",
      explanation: "Something went wrong",
      fix: "Check backend logs"
    });
  }
};