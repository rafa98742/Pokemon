import axios from "axios";

// Define o endereço base da PokéAPI
const api = axios.create({
    baseURL: "https://pokeapi.co/api/v2/"
});

export default api;