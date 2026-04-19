const analyzeBugWithAI = require("../services/aiService");
const Bug = require("../models/Bug");


function parseAIResponse(text) {
  return {
    problem: text.split("Root Cause:")[0]?.replace("Problem:", "").trim(),
    rootCause: text.split("Root Cause:")[1]?.split("Fix:")[0]?.trim(),
    fix: text.split("Fix:")[1]?.split("Steps")[0]?.trim(),
    steps: text.split("Steps")[1]?.trim()
  };
}

exports.analyzeBug = async (req, res) => {
  try {
    console.log("Controller hit");

    const { errorMessage, codeSnippet, logs } = req.body;

    console.log("Calling AI");

    const aiResponseText = await analyzeBugWithAI(errorMessage, codeSnippet, logs);
    const parsed = parseAIResponse(aiResponseText);

    const bug = new Bug({
      errorMessage,
      codeSnippet,
      logs,
      analysis: parsed
    });

    await bug.save();

    
    res.render("result", {
      analysis: bug.analysis
    });

  } catch (err) {
    console.log(" ERROR:", err);
    res.status(500).json({ error: "Server Error" });
  }
};

exports.getAllBugs = async (req, res) => {
  try {
    const bugs = await Bug.find().sort({ createdAt: -1 });

    res.render("bugs", { bugs }); 

  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).send("Failed to fetch bugs");
  }
};