import axios from 'axios'
const axiosInstance =axios.create({
    baseURL:import.meta.env.VITE_API_URL || "http://localhost:3000/api",
    withCredentials:true //browers will send the cookies to server automaticallly ,on every single req
})
export default axiosInstance; 