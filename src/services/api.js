import axios from 'axios';

const API_BASE_URL = 'https://challenge.outsera.tech/api/movies';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const obterAnosComMultiplosVencedores = async () => {
  try {
    const resposta = await api.get('/yearsWithMultipleWinners');
    return resposta.data;
  } catch (erro) {
    console.error('Erro ao obter anos com múltiplos vencedores:', erro);
    throw erro;
  }
};

export const obterEstudiosComContagemVitorias = async () => {
  try {
    const resposta = await api.get('/studiosWithWinCount');
    return resposta.data;
  } catch (erro) {
    console.error('Erro ao obter estúdios com contagem de vitórias:', erro);
    throw erro;
  }
};

export const obterIntervaloMaxMinVitoriaProdutores = async () => {
  try {
    const resposta = await api.get('/maxMinWinIntervalForProducers');
    return resposta.data;
  } catch (erro) {
    console.error('Erro ao obter intervalo de vitórias dos produtores:', erro);
    throw erro;
  }
};

export const obterVencedoresPorAno = async (ano) => {
  try {
    const resposta = await api.get(`/winnersByYear?year=${ano}`);
    return resposta.data;
  } catch (erro) {
    console.error('Erro ao obter vencedores por ano:', erro);
    throw erro;
  }
};

export const obterFilmes = async (parametros = {}) => {
  try {
    const { pagina = 0, tamanho = 15, vencedor, ano } = parametros;
    
    const queryParams = {
      page: pagina,
      size: tamanho,
    };
    
    if (vencedor !== undefined) {
      queryParams.winner = vencedor;
    }     
    if (ano) {
      queryParams.year = ano;
    }
    
    const resposta = await api.get(
      API_BASE_URL,
      { params: queryParams }
    );
    return resposta.data;
  } catch (erro) {
    console.error("Erro ao obter filmes:", erro);
    throw erro;
  }
};

export default api;

