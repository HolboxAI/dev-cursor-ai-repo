import axios from 'axios'

// All requests go to /api which Vite proxies to the Spring Boot backend.
const client = axios.create({
  baseURL: '/api',
})

// Attach the JWT (if present) to every outgoing request.
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('teapost_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default client
