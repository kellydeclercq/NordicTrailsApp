import Axios from "axios";

export const reviewAxios = Axios.create({
    baseURL: "http://localhost:5295", //TODO in appsettings zetten
    headers: {
            //TODO authorization toevoegen
          },
})
