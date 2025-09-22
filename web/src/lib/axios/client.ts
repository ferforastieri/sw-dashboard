import axios from 'axios'

import { env } from '@/env'

export const api = axios.create({
  baseURL: env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

if (env.VITE_ENABLE_API_DELAY) {
  api.interceptors.request.use((config) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(config), Math.round(Math.random() * 3000))
    })
  })
}

api.interceptors.request.use(
  async (config) => {
    let token = localStorage.getItem('token')
    if (!token) {
      token = sessionStorage.getItem('token')
    }
    
    if (token) {

      config.headers.Authorization = `${token}|${token}|${token}`
      config.headers.applocation = 'painel'
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => response,
  (error) => {

    if (error.response?.status === 401) {

      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)
