
import axios from 'axios'

const commonAPI = axios.create({
  baseURL: 'http://localhost:3000'
})

export default commonAPI
