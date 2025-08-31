import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://mern-job-portal-0ey2.onrender.com/api',
  withCredentials: true,
});

// 🔑 Attach JWT token to every request
instance.interceptors.request.use(
  (config) => {
    const storedUser = JSON.parse(localStorage.getItem("user")); 
    const token = storedUser?.token; // assuming backend sends { token, user }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default instance;
