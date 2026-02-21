import axios from 'axios';

const api = axios.create({
    baseURL: 'https://backend-cadastrousuarios.onrender.com',
})

export default api;