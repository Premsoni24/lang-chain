import 'dotenv/config';
import { ChatGroq } from '@langchain/groq';
import {ChatPromptTemplate} from '@langchain/core/prompts';
import { StringOutputParser,CommaSeparatedListOutputParser} from '@langchain/core/output_parsers';

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_Key,
   baseURL: 'https://api.groq.com/openai/v1',
  model: 'llama-3.3-70b-versatile',
});

async function chat() {
// const prompt = ChatPromptTemplate.fromMessages([
//     ["system", "You must answer in maximum 50 words. Never exceed 50 words."],
//     ["human", "tell me  about {topic} with example"]
// ]);

const prompt = ChatPromptTemplate.fromTemplate(
    "tell me about {topic} in {words} words"

)

// const formattedMsg = await prompt.formatMessages({
//     topic:"AI/ML",
//     words:20
// });

// const chain = prompt.pipe(model).pipe(new StringOutputParser());
const chain = prompt.pipe(model).pipe(new CommaSeparatedListOutputParser());

// const response = await model.invoke(formattedMsg);

const response = await chain.invoke({
    topic:"Maths",
    words:20
});
 console.log(response);
}

chat();