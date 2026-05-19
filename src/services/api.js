import axios from 'axios'

const api = axios.create({
  baseURL: 'https://duval-shop-api.onrender.com'
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth
export const inscription = (data) => api.post('/auth/inscription', data)
export const login = (data) => api.post('/auth/login', data)
export const getProfil = () => api.get('/auth/profil')
export const logout = (data) => api.post('/auth/logout', data)

// Produits
export const getProduits = (params) => api.get('/produits', { params })
export const createProduit = (data) => api.post('/produits', data, {
  headers: { 'Content-Type': 'multipart/form-data' }
})
export const deleteProduit = (id) => api.delete(`/produits/${id}`)

// Commandes
export const getCommandes = () => api.get('/commandes')
export const createCommande = (data) => api.post('/commandes', data)

export default api