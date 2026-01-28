import axios from 'axios';

const api = axios.create({
  // Apontando para o seu servidor na nuvem
  baseURL: 'https://casamento-backend-zlk5.onrender.com/api', 
});

export default api;