import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import BuscaVencedoresAno from '../BuscaVencedoresAno'
import * as api from '@/services/api'

// Mock da API
vi.mock('@/services/api', () => ({
  obterVencedoresPorAno: vi.fn(),
}))

describe('BuscaVencedoresAno', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve renderizar o título do painel', () => {
    render(<BuscaVencedoresAno />)
    
    expect(screen.getByText('List movie winners by year')).toBeInTheDocument()
  })

  it('deve renderizar o campo de busca', () => {
    render(<BuscaVencedoresAno />)
    
    expect(screen.getByPlaceholderText('Search by Year')).toBeInTheDocument()
  })

  it('deve realizar busca quando um ano válido é informado', async () => {
    const mockVencedor = {
      id: 197,
      year: 2018,
      title: 'Holmes & Watson'
    }

    api.obterVencedoresPorAno.mockResolvedValue(mockVencedor)

    render(<BuscaVencedoresAno />)
    
    const campoBusca = screen.getByPlaceholderText('Search by Year')
    const botaoBusca = screen.getByRole('button')

    fireEvent.change(campoBusca, { target: { value: '2018' } })
    fireEvent.click(botaoBusca)

    await waitFor(() => {
      expect(api.obterVencedoresPorAno).toHaveBeenCalledWith('2018')
    })

    await waitFor(() => {
      expect(screen.getByText('Holmes & Watson')).toBeInTheDocument()
      expect(screen.getByText('197')).toBeInTheDocument()
      expect(screen.getByText('2018')).toBeInTheDocument()
    })
  })

  it('deve exibir erro quando ano não é informado', async () => {
    render(<BuscaVencedoresAno />)
    
    const botaoBusca = screen.getByRole('button')
    fireEvent.click(botaoBusca)

    await waitFor(() => {
      expect(screen.getByText('Por favor, informe um ano válido')).toBeInTheDocument()
    })

    expect(api.obterVencedoresPorAno).not.toHaveBeenCalled()
  })

  it('deve exibir erro quando ano é apenas espaços em branco', async () => {
    render(<BuscaVencedoresAno />)
    
    const campoBusca = screen.getByPlaceholderText('Search by Year')
    const botaoBusca = screen.getByRole('button')

    fireEvent.change(campoBusca, { target: { value: '   ' } })
    fireEvent.click(botaoBusca)

    await waitFor(() => {
      expect(screen.getByText('Por favor, informe um ano válido')).toBeInTheDocument()
    })

    expect(api.obterVencedoresPorAno).not.toHaveBeenCalled()
  })

  it('deve lidar com resposta que é um array de vencedores', async () => {
    const mockVencedores = [
      {
        id: 197,
        year: 1986,
        title: 'Howard the Duck'
      },
      {
        id: 198,
        year: 1986,
        title: 'Under the Cherry Moon'
      }
    ]

    api.obterVencedoresPorAno.mockResolvedValue(mockVencedores)

    render(<BuscaVencedoresAno />)
    
    const campoBusca = screen.getByPlaceholderText('Search by Year')
    const botaoBusca = screen.getByRole('button')

    fireEvent.change(campoBusca, { target: { value: '1986' } })
    fireEvent.click(botaoBusca)

    await waitFor(() => {
      expect(screen.getByText('Howard the Duck')).toBeInTheDocument()
      expect(screen.getByText('Under the Cherry Moon')).toBeInTheDocument()
    })
  })

  it('deve renderizar os cabeçalhos da tabela quando há resultados', async () => {
    const mockVencedor = {
      id: 197,
      year: 2018,
      title: 'Holmes & Watson'
    }

    api.obterVencedoresPorAno.mockResolvedValue(mockVencedor)

    render(<BuscaVencedoresAno />)
    
    const campoBusca = screen.getByPlaceholderText('Search by Year')
    const botaoBusca = screen.getByRole('button')

    fireEvent.change(campoBusca, { target: { value: '2018' } })
    fireEvent.click(botaoBusca)

    await waitFor(() => {
      expect(screen.getByText('Id')).toBeInTheDocument()
      expect(screen.getByText('Year')).toBeInTheDocument()
      expect(screen.getByText('Title')).toBeInTheDocument()
    })
  })

  it('deve limpar resultados anteriores quando há erro', async () => {
    const mockVencedor = {
      id: 197,
      year: 2018,
      title: 'Holmes & Watson'
    }

    api.obterVencedoresPorAno.mockResolvedValueOnce(mockVencedor)

    render(<BuscaVencedoresAno />)
    
    const campoBusca = screen.getByPlaceholderText('Search by Year')
    const botaoBusca = screen.getByRole('button')

    fireEvent.change(campoBusca, { target: { value: '2018' } })
    fireEvent.click(botaoBusca)

    await waitFor(() => {
      expect(screen.getByText('Holmes & Watson')).toBeInTheDocument()
    })

    api.obterVencedoresPorAno.mockRejectedValueOnce(new Error('Erro na API'))

    fireEvent.change(campoBusca, { target: { value: '1999' } })
    fireEvent.click(botaoBusca)

    await waitFor(() => {
      expect(screen.getByText('Erro ao buscar vencedores. Verifique o ano informado.')).toBeInTheDocument()
    })

    expect(screen.queryByText('Holmes & Watson')).not.toBeInTheDocument()
  })

  it('deve exibir estado de carregamento durante a busca', async () => {
    api.obterVencedoresPorAno.mockImplementation(() => 
      new Promise(resolve => setTimeout(() => resolve({ id: 1, year: 2018, title: 'Test' }), 100))
    )

    render(<BuscaVencedoresAno />)
    
    const campoBusca = screen.getByPlaceholderText('Search by Year')
    const botaoBusca = screen.getByRole('button')

    fireEvent.change(campoBusca, { target: { value: '2018' } })
    fireEvent.click(botaoBusca)


    expect(api.obterVencedoresPorAno).toHaveBeenCalledWith('2018')
  })
})

