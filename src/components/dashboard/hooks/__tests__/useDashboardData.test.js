import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useDashboardData } from '../useDashboardData'
import * as api from '@/services/api'

vi.mock('@/services/api', () => ({
  obterAnosComMultiplosVencedores: vi.fn(),
  obterEstudiosComContagemVitorias: vi.fn(),
  obterIntervaloMaxMinVitoriaProdutores: vi.fn(),
}))

describe('useDashboardData', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve inicializar com estado de carregamento ativo', () => {
    api.obterAnosComMultiplosVencedores.mockImplementation(() => new Promise(() => {}))
    api.obterEstudiosComContagemVitorias.mockImplementation(() => new Promise(() => {}))
    api.obterIntervaloMaxMinVitoriaProdutores.mockImplementation(() => new Promise(() => {}))

    const { result } = renderHook(() => useDashboardData())

    expect(result.current.carregando.anos).toBe(true)
    expect(result.current.carregando.estudios).toBe(true)
    expect(result.current.carregando.produtores).toBe(true)
    expect(result.current.anosMultiplosVencedores).toEqual([])
    expect(result.current.estudiosVitorias).toEqual([])
    expect(result.current.intervaloProdutores).toEqual({ min: [], max: [] })
  })

  it('deve carregar dados com sucesso', async () => {
    const mockAnosData = {
      years: [
        { year: 1986, winnerCount: 2 },
        { year: 1990, winnerCount: 2 }
      ]
    }

    const mockEstudiosData = {
      studios: [
        { name: 'Columbia Pictures', winCount: 7 },
        { name: 'Paramount Pictures', winCount: 6 },
        { name: 'Warner Bros.', winCount: 5 },
        { name: 'Universal Pictures', winCount: 4 }
      ]
    }

    const mockProdutoresData = {
      min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
      max: [{ producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 }]
    }

    api.obterAnosComMultiplosVencedores.mockResolvedValue(mockAnosData)
    api.obterEstudiosComContagemVitorias.mockResolvedValue(mockEstudiosData)
    api.obterIntervaloMaxMinVitoriaProdutores.mockResolvedValue(mockProdutoresData)

    const { result } = renderHook(() => useDashboardData())

    await waitFor(() => {
      expect(result.current.carregando.anos).toBe(false)
      expect(result.current.carregando.estudios).toBe(false)
      expect(result.current.carregando.produtores).toBe(false)
    })

    expect(result.current.anosMultiplosVencedores).toEqual(mockAnosData.years)
    expect(result.current.estudiosVitorias).toEqual(mockEstudiosData.studios.slice(0, 3))
    expect(result.current.intervaloProdutores).toEqual(mockProdutoresData)
  })

  it('deve limitar estúdios a apenas os 3 primeiros', async () => {
    const mockEstudiosData = {
      studios: [
        { name: 'Columbia Pictures', winCount: 7 },
        { name: 'Paramount Pictures', winCount: 6 },
        { name: 'Warner Bros.', winCount: 5 },
        { name: 'Universal Pictures', winCount: 4 },
        { name: 'MGM', winCount: 3 }
      ]
    }

    api.obterAnosComMultiplosVencedores.mockResolvedValue({ years: [] })
    api.obterEstudiosComContagemVitorias.mockResolvedValue(mockEstudiosData)
    api.obterIntervaloMaxMinVitoriaProdutores.mockResolvedValue({ min: [], max: [] })

    const { result } = renderHook(() => useDashboardData())

    await waitFor(() => {
      expect(result.current.carregando.estudios).toBe(false)
    })

    expect(result.current.estudiosVitorias).toHaveLength(3)
    expect(result.current.estudiosVitorias).toEqual([
      { name: 'Columbia Pictures', winCount: 7 },
      { name: 'Paramount Pictures', winCount: 6 },
      { name: 'Warner Bros.', winCount: 5 }
    ])
  })

  it('deve lidar com dados undefined ou null das APIs', async () => {
    api.obterAnosComMultiplosVencedores.mockResolvedValue({})
    api.obterEstudiosComContagemVitorias.mockResolvedValue({})
    api.obterIntervaloMaxMinVitoriaProdutores.mockResolvedValue({})

    const { result } = renderHook(() => useDashboardData())

    await waitFor(() => {
      expect(result.current.carregando.anos).toBe(false)
      expect(result.current.carregando.estudios).toBe(false)
      expect(result.current.carregando.produtores).toBe(false)
    })

    expect(result.current.anosMultiplosVencedores).toEqual([])
    expect(result.current.estudiosVitorias).toEqual([])
    expect(result.current.intervaloProdutores).toEqual({})
  })

  it('deve lidar com erros nas APIs', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    api.obterAnosComMultiplosVencedores.mockRejectedValue(new Error('Erro API Anos'))
    api.obterEstudiosComContagemVitorias.mockRejectedValue(new Error('Erro API Estudios'))
    api.obterIntervaloMaxMinVitoriaProdutores.mockRejectedValue(new Error('Erro API Produtores'))

    const { result } = renderHook(() => useDashboardData())

    await waitFor(() => {
      expect(result.current.carregando.anos).toBe(false)
      expect(result.current.carregando.estudios).toBe(false)
      expect(result.current.carregando.produtores).toBe(false)
    })

    expect(consoleSpy).toHaveBeenCalledWith('Erro ao carregar dados do dashboard:', expect.any(Error))
    
    expect(result.current.anosMultiplosVencedores).toEqual([])
    expect(result.current.estudiosVitorias).toEqual([])
    expect(result.current.intervaloProdutores).toEqual({ min: [], max: [] })

    consoleSpy.mockRestore()
  })

  it('deve chamar todas as APIs em paralelo', async () => {
    api.obterAnosComMultiplosVencedores.mockResolvedValue({ years: [] })
    api.obterEstudiosComContagemVitorias.mockResolvedValue({ studios: [] })
    api.obterIntervaloMaxMinVitoriaProdutores.mockResolvedValue({ min: [], max: [] })

    renderHook(() => useDashboardData())

    expect(api.obterAnosComMultiplosVencedores).toHaveBeenCalledTimes(1)
    expect(api.obterEstudiosComContagemVitorias).toHaveBeenCalledTimes(1)
    expect(api.obterIntervaloMaxMinVitoriaProdutores).toHaveBeenCalledTimes(1)
  })

  it('deve carregar dados apenas uma vez na montagem do componente', async () => {
    api.obterAnosComMultiplosVencedores.mockResolvedValue({ years: [] })
    api.obterEstudiosComContagemVitorias.mockResolvedValue({ studios: [] })
    api.obterIntervaloMaxMinVitoriaProdutores.mockResolvedValue({ min: [], max: [] })

    const { rerender } = renderHook(() => useDashboardData())

    await waitFor(() => {
      expect(api.obterAnosComMultiplosVencedores).toHaveBeenCalledTimes(1)
    })

    rerender()

    expect(api.obterAnosComMultiplosVencedores).toHaveBeenCalledTimes(1)
    expect(api.obterEstudiosComContagemVitorias).toHaveBeenCalledTimes(1)
    expect(api.obterIntervaloMaxMinVitoriaProdutores).toHaveBeenCalledTimes(1)
  })
})

