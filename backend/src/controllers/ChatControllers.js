import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const GeminiRequest = async (req, res) => {
  try {
    const { message } = req.body;
    // const interaction = await ai.interactions.create({
    //   model: "gemini-2.5-flash",
    //   input: message,
    // });
    // res.json({ response: interaction.output_text });
    return res.json({
      success: true,
      reply: "Your message was received successfully",
    });
  } catch (error) {
    console.error("Error in GeminiRequest:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export { GeminiRequest };
