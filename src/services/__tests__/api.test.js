import { describe, it, expect, vi, beforeEach } from 'vitest'
import axios from 'axios'

// Mock do axios
vi.mock('axios')
const mockedAxios = vi.mocked(axios)

// Mock da instância da API
const mockApiInstance = {
  get: vi.fn(),
}

describe('Serviços da API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    
    // Mock do axios.create para retornar nossa instância mockada
    mockedAxios.create.mockReturnValue(mockApiInstance)
  })

  describe('obterAnosComMultiplosVencedores', () => {
    it('deve retornar dados de anos com múltiplos vencedores', async () => {
      const mockData = {
        years: [
          { year: 1986, winnerCount: 2 },
          { year: 1990, winnerCount: 2 }
        ]
      }

      mockApiInstance.get.mockResolvedValue({ data: mockData })

      // Importar dinamicamente para garantir que o mock está ativo
      const { obterAnosComMultiplosVencedores } = await import('../api')
      const resultado = await obterAnosComMultiplosVencedores()

      expect(mockApiInstance.get).toHaveBeenCalledWith('/yearsWithMultipleWinners')
      expect(resultado).toEqual(mockData)
    })

    it('deve tratar erro na requisição', async () => {
      mockApiInstance.get.mockRejectedValue(new Error('Erro de rede'))

      const { obterAnosComMultiplosVencedores } = await import('../api')
      
      await expect(obterAnosComMultiplosVencedores()).rejects.toThrow('Erro de rede')
    })
  })

  describe('obterEstudiosComContagemVitorias', () => {
    it('deve retornar dados de estúdios com contagem de vitórias', async () => {
      const mockData = {
        studios: [
          { name: 'Columbia Pictures', winCount: 7 },
          { name: 'Paramount Pictures', winCount: 6 }
        ]
      }

      mockApiInstance.get.mockResolvedValue({ data: mockData })

      const { obterEstudiosComContagemVitorias } = await import('../api')
      const resultado = await obterEstudiosComContagemVitorias()

      expect(mockApiInstance.get).toHaveBeenCalledWith('/studiosWithWinCount')
      expect(resultado).toEqual(mockData)
    })
  })

  describe('obterIntervaloMaxMinVitoriaProdutores', () => {
    it('deve retornar dados de intervalo de produtores', async () => {
      const mockData = {
        min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
        max: [{ producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 }]
      }

      mockApiInstance.get.mockResolvedValue({ data: mockData })

      const { obterIntervaloMaxMinVitoriaProdutores } = await import('../api')
      const resultado = await obterIntervaloMaxMinVitoriaProdutores()

      expect(mockApiInstance.get).toHaveBeenCalledWith('/maxMinWinIntervalForProducers')
      expect(resultado).toEqual(mockData)
    })
  })

  describe('obterVencedoresPorAno', () => {
    it('deve retornar vencedores de um ano específico', async () => {
      const mockData = {
        id: 197,
        year: 2018,
        title: 'Holmes & Watson'
      }

      mockApiInstance.get.mockResolvedValue({ data: mockData })

      const { obterVencedoresPorAno } = await import('../api')
      const resultado = await obterVencedoresPorAno(2018)

      expect(mockApiInstance.get).toHaveBeenCalledWith('/winnersByYear?year=2018')
      expect(resultado).toEqual(mockData)
    })
  })

  describe('obterFilmes', () => {
    it('deve retornar lista de filmes com parâmetros padrão', async () => {
      const mockData = {
        content: [
          {
            id: 1,
            year: 1980,
            title: 'Filme Teste',
            studios: ['Estúdio A'],
            producers: ['Produtor A'],
            winner: true
          }
        ],
        totalPages: 1,
        totalElements: 1
      }

      mockApiInstance.get.mockResolvedValue({ data: mockData })

      const { obterFilmes } = await import('../api')
      const resultado = await obterFilmes()

      expect(mockApiInstance.get).toHaveBeenCalledWith('https://challenge.outsera.tech/api/movies', {
        params: {
          page: 0,
          size: 15
        }
      })
      expect(resultado).toEqual(mockData)
    })

    it('deve incluir parâmetros de filtro quando fornecidos', async () => {
      const mockData = { content: [], totalPages: 0, totalElements: 0 }

      mockApiInstance.get.mockResolvedValue({ data: mockData })

      const parametros = {
        pagina: 1,
        tamanho: 20,
        vencedor: true,
        ano: 2018
      }

      const { obterFilmes } = await import('../api')
      await obterFilmes(parametros)

      expect(mockApiInstance.get).toHaveBeenCalledWith('https://challenge.outsera.tech/api/movies', {
        params: {
          page: 1,
          size: 20,
          winner: true,
          year: 2018
        }
      })
    })

    it('deve incluir apenas parâmetros definidos', async () => {
      const mockData = { content: [], totalPages: 0, totalElements: 0 }

      mockApiInstance.get.mockResolvedValue({ data: mockData })

      const parametros = {
        ano: 2018
      }

      const { obterFilmes } = await import('../api')
      await obterFilmes(parametros)

      expect(mockApiInstance.get).toHaveBeenCalledWith('https://challenge.outsera.tech/api/movies', {
        params: {
          page: 0,
          size: 15,
          year: 2018
        }
      })
    })
  })
})