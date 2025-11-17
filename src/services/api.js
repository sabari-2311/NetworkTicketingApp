import axios from "axios"

const api = axios.create({ baseURL: "http://localhost:8080/api" })

// Add JWT token to headers if available
api.interceptors.request.use(config => {
  const token = sessionStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const loginUser = (email, password) =>
  api.post('/auth/login', { email, password })

export const getUserByEmail = (email) =>
  api.get(`/users/by-email`, { params: { email } })

export default api
