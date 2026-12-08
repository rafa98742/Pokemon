// Funçoes de buscas
// Importa a instância do Axios que configuramos acima
import Poke_API from "Poke_API";

// Função que busca UM pokémon pelo nome ou número (ex: "pikachu" ou "25")
// "async" indica que a função é assíncrona: ela espera a resposta da API
export async function buscarPorNome(nome) {
    // toLowerCase(): a API só aceita letras minúsculas
    // trim(): remove espaços no começo e no fim do texto digitado
    // Chamada final: GET https://pokeapi.co/api/v2/pokemon/pikachu
    const response = await api.get(`pokemon/${nome.toLowerCase().trim()}`);

    // O Axios guarda o conteúdo da resposta em "response.data"
    return response.data;
}

// Função que busca TODOS os pokémons de um tipo (ex: "fire", "water")
export async function buscarPorTipo(tipo) {
    // Chamada final: GET https://pokeapi.co/api/v2/type/fire
    const response = await api.get(`type/${tipo.toLowerCase().trim()}`);

    // A API devolve uma lista assim: [{ pokemon: { name, url }, slot }, ...]
    // Com o map(), pegamos só o objeto "pokemon" (nome e url) de cada item
    return response.data.pokemon.map((item) => item.pokemon);
}