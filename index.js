import 'dotenv/config';
import { ChatGroq } from '@langchain/groq';

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_Key,
   baseURL: 'https://api.groq.com/openai/v1',
  model: 'llama-3.3-70b-versatile',
});

async function main() {
//   const response = await model.invoke(
//     'give me 5 cities'
//   );

//   console.log(response.content);

// batching multiple requests together
// const response = await model.batch([
//     "top 5 country name",
//     "top cricketers name in world",
// ]);

// for(let i = 0; i< response.length; i++){
// console.log(response[i].content);
// }

const response = await model.stream("top cricketers name in world");
for await (const chunk of response) {
  console.log(chunk.content);
}
}
main();