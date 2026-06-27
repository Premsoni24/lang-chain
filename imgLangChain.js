// import {DallEAPIWrapper} from '@langchain/openai'
// import dotenv from 'dotenv'
// dotenv.config()

// async function generateImages(){
//     const dalleWrapper = new DallEAPIWrapper({
//         apiKey: process.env.GROQ_API_KEY,
//         n:1,
//         model:'dall-e-3',
//     });
//     const imageUrl = await dalleWrapper.invoke('a white siamese cat');
//     console.log(imageUrl);
// }
// generateImages();

import "dotenv/config";
import { ChatGroq } from "@langchain/groq";

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "llama-3.3-70b-versatile",
});

async function generateImage() {
  const response = await model.invoke(`
    Create a detailed cinematic image prompt for:
    "cat jumpling on bed"

    Return only the image prompt.
  `);

  const imagePrompt = response.content;

  const imageUrl =
    `https://image.pollinations.ai/prompt/${encodeURIComponent(imagePrompt)}`;

//   console.log("Prompt:");
//   console.log(imagePrompt);

  console.log("\nImage URL:");
  console.log(imageUrl);
}

generateImage();
