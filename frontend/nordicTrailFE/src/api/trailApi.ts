import Axios from "axios";

export const trailAxios = Axios.create({
    baseURL: import.meta.env.VITE_TRAIL_API_URL,      
})
