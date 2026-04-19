const Groq = require("groq-sdk");

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const analyzeBugWithAI = async (error, code, logs) => {
  try {
    const prompt = `
        You are a senior software engineer.

        Analyze this bug:

        Error: ${error}
        Code: ${code}
        Logs: ${logs}

        Return ONLY in this exact format:

        Problem: clearly describe the issue
        Root Cause: explain why it happened (be specific to code)
        Fix: give a clear fix
        Steps to Reproduce: list steps clearly (no repetition)

        Keep answers short and precise.
        Do NOT repeat labels.
        Do NOT add extra text.
        `;

    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "user", content: prompt }
      ],
    });

    return response.choices[0].message.content;

  } catch (err) {
    console.log("GROQ ERROR:", err.message);
    return "AI failed";
  }
};

module.exports = analyzeBugWithAI;























// const analyzeBugWithAI = async (error, code, logs) => {
//   let problem = "";
//   let rootCause = "";
//   let fix = "";
//   let steps = "";

//   const combinedInput = (error + code + logs).toLowerCase();

//   // 🔍 Pattern detection
//   if (combinedInput.includes("undefined")) {
//     problem = "Accessing property of undefined variable";
//     rootCause = "Variable not initialized or API response missing";
//     fix = "Add null checks or ensure data is available before usage";
//     steps = "Run code without initializing variable → access property → crash";
//   } 
//   else if (combinedInput.includes("null")) {
//     problem = "Trying to access property of null object";
//     rootCause = "Object is null due to missing assignment";
//     fix = "Check for null before accessing properties";
//     steps = "Set variable to null → access property → error";
//   } 
//   else if (combinedInput.includes("fetch") || combinedInput.includes("api")) {
//     problem = "API response handling issue";
//     rootCause = "Async data not handled properly";
//     fix = "Use async/await or handle promises correctly";
//     steps = "Call API → access response before resolve → undefined error";
//   } 
//   else if (combinedInput.includes("syntax")) {
//     problem = "Syntax error in code";
//     rootCause = "Invalid syntax or misplaced brackets";
//     fix = "Fix syntax and check brackets";
//     steps = "Run incorrect syntax → compilation fails";
//   } 
//   else if (combinedInput.includes("500")) {
//     problem = "Internal server error";
//     rootCause = "Backend crash or DB failure";
//     fix = "Check server logs and DB connection";
//     steps = "Trigger API → backend fails → returns 500";
//   } 
//   else {
//     problem = "Unhandled or complex bug";
//     rootCause = "Possible logic issue or unexpected input";
//     fix = "Debug step-by-step and check logs carefully";
//     steps = "Run program → observe unexpected behavior → trace issue";
//   }

//   return {
//     problem,
//     rootCause,
//     fix,
//     steps
//   };
// };

// module.exports = analyzeBugWithAI;