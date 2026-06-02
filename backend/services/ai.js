import axios from "axios";

export const generateContent = async (prompt) => {
  const res = await axios.post("http://localhost:11434/api/generate", {
    model: "llama3",
    prompt: prompt,
    stream: false,
  });

  return res.data.response;
};