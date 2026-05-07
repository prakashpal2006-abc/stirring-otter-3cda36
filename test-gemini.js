import { GoogleGenerativeAI } from '@google/generative-ai';
const genAI = new GoogleGenerativeAI('AIzaSyBl5kpR-tkfrl5lCdr98QovHdXoyTFle-E');
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
async function run() {
  try {
    const result = await model.generateContent('hello');
    console.log(result.response.text());
  } catch (e) {
    console.error('Error:', e.message);
  }
}
run();
