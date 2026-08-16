import axios from 'axios';

const api = axios.create({
  baseURL: 'https://expense-manager-ekcg.vercel.app/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
