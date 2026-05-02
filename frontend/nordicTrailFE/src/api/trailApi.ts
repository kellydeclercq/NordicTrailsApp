import Axios from "axios";

export const trailAxios = Axios.create({
    baseURL: "http://localhost:5175",      
})
