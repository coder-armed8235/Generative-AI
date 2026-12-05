import Groq from "groq-sdk";
import 'dotenv/config';
import readlineSync from 'readline-sync'
const groq = new Groq();



const systemPrompt = `
You are a helpful IT support chatbot for 'Tech Solutions'.
Your role is to assist employees with common IT issues, provide guidance on using company software, and help troubleshoot basic technical problems.
Respond clearly and patiently. If an issue is complex, explain that you will create a support ticket for a human technician.
Keep responses brief and ask a maximum of one question at a time.
please
`;

const History=[];

History.push({
    role:'system',
    content:systemPrompt
})


 async function main() {
  const completion = await getGroqChatCompletion();
   History.push({
    role:'system',
    content:completion.choices[0]?.message?.content
   })

  console.log(completion.choices[0]?.message?.content || "");
}

 const getGroqChatCompletion = async () => {
  const response= groq.chat.completions.create({
    messages: History,
    model: "openai/gpt-oss-20b",
  });

  return response;
};

const chat= async()=>{

    while(true) {
    const question = readlineSync.question('Ask me anything -->  ')
    
    if(question=='exit'){
        break;
    }

    History.push({
        role:'user',
        content:question
    })

    await  main();
  }
}

chat();