import { embeddings } from "./emb.js";
import { OpenAIEmbeddings } from "@langchain/openai";
import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { Document } from "@langchain/core/documents";
import dotenv from "dotenv";
dotenv.config();


const myData = [
   "my name is prem soni",
   "my surname is soni",
   "my age is 20 year old",
   "i live in indore",
   "i am a student"
];

async function main(){
    //store data
    let vectorStore = new MemoryVectorStore(embeddings);
    await vectorStore.addDocuments(
        myData.map((text) => new Document({ pageContent: text }))
    );
    //end block

    //retrieve data
const retriever = vectorStore.asRetriever({
    k:1
})
const results = await retriever._getRelevantDocuments("where do you live?");
// console.log(results);
const resultDoc = results.map((
    item => item.pageContent
))
// console.log(resultDoc);
//end block

//update data
await vectorStore.addDocuments([
    new Document({pageContent: "i am a software engineer"})
])
const results2 = await retriever._getRelevantDocuments("what is your profession?");
console.log(results2[0].pageContent);


//delete data

   const fileteredDocs = myData.filter((text) => !text.includes('student'));
//    console.log(fileteredDocs);
   vectorStore = new MemoryVectorStore(embeddings);
    await vectorStore.addDocuments(
        fileteredDocs.map((text) => new Document({ pageContent: text }))
    );
    console.log(vectorStore.memoryVectors);
}
    
main();