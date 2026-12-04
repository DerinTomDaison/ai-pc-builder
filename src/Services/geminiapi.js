
import axios from 'axios'

const WORKER_URL = 'https://my-chatbot-backend.krishnanathks2003.workers.dev/'

export const generateResponse = async (message) => {
    try {

        const response = await axios.post(WORKER_URL, {
            message
        })

        return response.data.reply

    } catch (error) {

        console.error('Chatbot Error:', error)
        throw error

    }
}
