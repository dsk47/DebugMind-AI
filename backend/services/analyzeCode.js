const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function analyzeCode(code) {
  const prompt = `
You are a debugging assistant.

Analyze the code and return:
1. Issue
2. Explanation
3. Fix

Code:
${code}
`;

  const response = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    model: "llama-3.3-70b-versatile",
  });

  return response.choices[0].message.content;
}

module.exports = analyzeCode;