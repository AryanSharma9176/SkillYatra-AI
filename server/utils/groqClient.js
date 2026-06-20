import Groq from 'groq-sdk';

const DEFAULT_MODELS = {
  roadmap: 'llama-3.3-70b-versatile',
  chat: 'llama-3.1-8b-instant',
  quiz: 'llama-3.1-8b-instant',
  project: 'llama-3.1-8b-instant',
};

const MODEL_ENV_KEYS = {
  roadmap: 'GROQ_ROADMAP_MODEL',
  chat: 'GROQ_CHAT_MODEL',
  quiz: 'GROQ_QUIZ_MODEL',
  project: 'GROQ_PROJECT_MODEL',
};

let groqClient;

const getGroqClient = () => {
  if (!process.env.GROQ_API_KEY) {
    const error = new Error('GROQ_API_KEY is not configured on the server');
    error.statusCode = 500;
    throw error;
  }

  if (!groqClient) {
    groqClient = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }

  return groqClient;
};

const getGroqModel = (purpose) => {
  const envKey = MODEL_ENV_KEYS[purpose];
  return process.env[envKey] || DEFAULT_MODELS[purpose];
};

export { getGroqModel };
export default getGroqClient;
