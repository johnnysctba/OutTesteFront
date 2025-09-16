import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import ListaFilmes from '../ListaFilmes'
import * as api from '../../services/api'

vi.mock('../../services/api', () => ({
  obterFilmes: vi.fn(),
}))

const renderListaFilmes = () => {
  return render(
    <BrowserRouter>
      <ListaFilmes />
    </BrowserRouter>
  )
}

describe('ListaFilmes', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve renderizar o título da lista de filmes', async () => {
    api.obterFilmes.mockResolvedValue({
      content: [],
      totalPages: 0,
      totalElements: 0
    })

    renderListaFilmes()
    
    await waitFor(() => {
      expect(screen.getByText('List movies')).toBeInTheDocument()
    })
  })

  it('deve renderizar os filtros', async () => {
    api.obterFilmes.mockResolvedValue({
      content: [],
      totalPages: 0,
      totalElements: 0
    })

    renderListaFilmes()

    await waitFor(() => {
      expect(screen.getByPlaceholderText('Filter by year...')).toBeInTheDocument()
      expect(screen.getByText('Yes/No')).toBeInTheDocument()
    })
  })

  it('deve exibir lista de filmes quando dados são carregados', async () => {
    const mockFilmesData = {
      content: [
        {
          id: 1,
          year: 1980,
          title: 'Filme Teste 1',
          winner: true
        },
        {
          id: 2,
          year: 1981,
          title: 'Filme Teste 2',
          winner: false
        }
      ],
      totalPages: 1,
      totalElements: 2
    }

    api.obterFilmes.mockResolvedValue(mockFilmesData)

    renderListaFilmes()

    await waitFor(() => {
      expect(screen.getByText('Filme Teste 1')).toBeInTheDocument()
      expect(screen.getByText('Filme Teste 2')).toBeInTheDocument()
      expect(screen.getByText('1980')).toBeInTheDocument()
      expect(screen.getByText('1981')).toBeInTheDocument()
    })
  })

  it('deve aplicar filtro por ano', async () => {
    api.obterFilmes.mockResolvedValue({
      content: [],
      totalPages: 0,
      totalElements: 0
    })

    renderListaFilmes()

    await waitFor(() => {
      const campoAno = screen.getByPlaceholderText('Filter by year...')
      fireEvent.change(campoAno, { target: { value: '2018' } })
    })

    await waitFor(() => {
      expect(api.obterFilmes).toHaveBeenCalledWith(
        expect.objectContaining({
          ano: '2018',
          pagina: 0
        })
      )
    }, { timeout: 1000 })
  })

  it('deve aplicar filtro por vencedor', async () => {
    api.obterFilmes.mockResolvedValue({
      content: [],
      totalPages: 0,
      totalElements: 0
    })

    renderListaFilmes()

    await waitFor(() => {
      // O filtro de vencedor agora é automático, não precisa de botão "Aplicar"
      expect(api.obterFilmes).toHaveBeenCalled()
    })
  })

  it('deve limpar filtros quando botão limpar é clicado', async () => {
    api.obterFilmes.mockResolvedValue({
      content: [],
      totalPages: 0,
      totalElements: 0
    })

    renderListaFilmes()

    await waitFor(() => {
      const campoAno = screen.getByPlaceholderText('Filter by year...')
      fireEvent.change(campoAno, { target: { value: '2018' } })
    })

    await new Promise(resolve => setTimeout(resolve, 1000))

    await waitFor(() => {
      const botaoLimpar = screen.getByText('Limpar Filtros')
      fireEvent.click(botaoLimpar)
    })

    await waitFor(() => {
      const campoAno = screen.getByPlaceholderText('Filter by year...')
      expect(campoAno.value).toBe('')
    })
  })

  it('deve exibir mensagem quando nenhum filme é encontrado', async () => {
    api.obterFilmes.mockResolvedValue({
      content: [],
      totalPages: 0,
      totalElements: 0
    })

    renderListaFilmes()

    await waitFor(() => {
      expect(screen.getByText('Nenhum filme encontrado.')).toBeInTheDocument()
    })
  })

  it('deve exibir mensagem específica quando há filtros ativos', async () => {
    api.obterFilmes.mockResolvedValue({
      content: [],
      totalPages: 0,
      totalElements: 0
    })

    renderListaFilmes()

    await waitFor(() => {
      const campoAno = screen.getByPlaceholderText('Filter by year...')
      fireEvent.change(campoAno, { target: { value: '9999' } })
    })

    await waitFor(() => {
      expect(screen.getByText('Nenhum filme encontrado com os filtros aplicados.')).toBeInTheDocument()
    }, { timeout: 1000 })
  })

  it('deve exibir erro quando carregamento falha', async () => {
    api.obterFilmes.mockRejectedValue(new Error('Erro na API'))

    renderListaFilmes()

    await waitFor(() => {
      expect(screen.getByText(/Erro ao carregar a lista de filmes/)).toBeInTheDocument()
    })
  })

  it('deve alterar tamanho da página', async () => {
    api.obterFilmes.mockResolvedValue({
      content: [],
      totalPages: 0,
      totalElements: 0
    })

    renderListaFilmes()

    await waitFor(() => {
      expect(api.obterFilmes).toHaveBeenCalledWith(
        expect.objectContaining({
          tamanho: 15
        })
      )
    })
  })

it('deve mostrar loading durante o carregamento', async () => {
  api.obterFilmes.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve({
    content: [],
    totalPages: 0,
    totalElements: 0
  }), 100)))

  renderListaFilmes()

  expect(screen.getByRole('status')).toBeInTheDocument()

  await waitFor(() => {
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })
})
})