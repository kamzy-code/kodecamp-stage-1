import { marked } from "marked";
import { markedTerminal} from "marked-terminal";
import readLine from "readline";
import dotenv from "dotenv";
dotenv.config();

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL_NAME = process.env.MODEL_NAME;

marked.use(markedTerminal());

async function main() {
  
  const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const userName: string = await new Promise((resolve) => {
    rl.question("Enter your name: ", (name) => {
      resolve(name);
    });
  });
  console.log();
  console.log("Welcome to the KodeCamp Stage 1!");
  console.log(`Hello, ${userName}!`);

  const prompt: string = await new Promise((resolve) => {
    rl.question("Write a message... ", (message) => {
      resolve(message);
    });
  });

  console.log(prompt);
  rl.close();

  const response = await callOpenRouter(prompt);
  console.log();
  console.log(marked.parse(response));
}

async function callOpenRouter(prompt: string) {
  console.log();
  console.log();
  console.log("Generating response from OpenRouter...");
  // API call with reasoning
  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        reasoning: { enabled: true },
      }),
    },
  );

  // Extract the assistant message
  const result = await response.json();
  const assistantMessage = result.choices[0].message.content;

  return(assistantMessage);
}

main();
