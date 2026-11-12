import { GoogleGenAI } from '@google/genai'

const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY
})

export const generateResponse = async (message) => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: message,
              config: {
            systemInstruction: 'Give professional, clear and concise short answers and no un wanted symbols make small heading and answer in a paragraph most important the response needed to be faster as possible .'
        }
        })

        return response.text

    } catch (error) {
        console.error('Gemini API Error:', error)
        throw error
    }
}