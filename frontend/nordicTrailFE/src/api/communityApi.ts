import Axios from "axios";

export const reviewAxios = Axios.create({
    baseURL: import.meta.env.VITE_REVIEW_API_URL, 
})
