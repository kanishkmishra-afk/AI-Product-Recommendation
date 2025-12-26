import { GoogleGenerativeAI } from "@google/generative-ai";
import { products } from "../data/products.js";

let genAIs=null;
function getClient(){
  if(!genAIs){
   genAIs = new GoogleGenerativeAI( import.meta.env.VITE_GEMINI_API_KEY);

}
return genAIs;
}
// Main function to return product recommendation
async function generateProductRecommendation(userInput) {
  try {
    const genAI = getClient();
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-lite",
    });

    const prompt = `
You are a recommendation engine.

User preference:${userInput}

Available products:${JSON.stringify(products)}

Return ONLY valid JSON in this format:
{
  "recommendedProductIds": number[]
}
Do not include explanations.
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const cleanText = text
                      .replace(/```json/g, "")
                      .replace(/```/g, "")
                      .trim();

    const parsed = JSON.parse(cleanText);

    return parsed;

  } catch (error) {
    console.error("AI Recommendation Error:", error);
    // throw new Error("Failed to generate code review");
    return false
  }
}

export default generateProductRecommendation;
