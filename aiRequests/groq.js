import Groq from "groq-sdk";

const groq = new Groq()

export const getGroqChatCompletion = async (userInput) => {
  return groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: "Answer first in 7 lines max.no recap, no filler. Expand only if the user says more, explain, or details"
      },
      {
        role: "user",
        content: `${userInput}`,
      },
    ],
    model: "openai/gpt-oss-20b",
  });
};