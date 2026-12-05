import Groq from "groq-sdk";
import 'dotenv/config';
import readlineSync  from 'readline-sync';
const groq = new Groq();

export async function main() {
  const stream = await getGroqChatStream();
  let assistantResponse = "";
  for await (const chunk of stream) {
    // Print the completion returned by the LLM.
    const content= chunk.choices[0]?.delta?.content;
    assistantResponse+=content;
    process.stdout.write(chunk.choices[0]?.delta?.content || "");

  }
  process.stdout.write("\n");
    History.push({
        role:'system',
        content:assistantResponse
    })
}

const History=[]

export async function getGroqChatStream() {
  return groq.chat.completions.create({
    //
    // Required parameters
    messages: History,
    // The language model which will generate the completion.
    model: "openai/gpt-oss-20b",
    temperature: 0.5,
    max_completion_tokens: 4096,
    top_p: 1,
    stop: null,
    stream: true,
  });
}

const chat= async ()=>{
while(true){
    const question = readlineSync.question('Ask me anything--> ');

    if(question=='exit'){
       break;
    }

    History.push({
        role:'user',
        content:question
    })
    
   await main();
 }

}


chat();