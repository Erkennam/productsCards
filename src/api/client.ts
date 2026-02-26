import axios from 'axios'

export const apiClient = axios.create({
  baseURL: 'https://68db732f445fdb39dc256ca4.mockapi.io',
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
  },
})