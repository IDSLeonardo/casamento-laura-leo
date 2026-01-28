import axios from 'axios';

const api = axios.create({
  // TEM que ser o link do Render, sem barra no final
  baseURL: 'https://casamento-backend-zlk5.onrender.com/api', 
});

export default api;