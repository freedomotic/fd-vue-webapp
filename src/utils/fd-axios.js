import axios from 'axios'
import { FD_API_URL } from './config'

export default axios.create({
  baseURL: FD_API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
})
