import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Dashboard from '../Dashboard'
import * as api from '../../services/api'

vi.mock('../../services/api', () => ({
  obterAnosComMultiplosVencedores: vi.fn(),
  obterEstudiosComContagemVitorias: vi.fn(),
  obterIntervaloMaxMinVitoriaProdutores: vi.fn(),
  obterVencedoresPorAno: vi.fn(),
}))

const renderDashboard = () => {
  return render(
    <BrowserRouter>
      <Dashboard />
    </BrowserRouter>
  )
}

describe('Dashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve renderizar o título do dashboard', () => {
    api.obterAnosComMultiplosVencedores.mockResolvedValue({ years: [] })
    api.obterEstudiosComContagemVitorias.mockResolvedValue({ studios: [] })
    api.obterIntervaloMaxMinVitoriaProdutores.mockResolvedValue({ min: [], max: [] })

    renderDashboard()
    
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })

  it('deve renderizar os 4 painéis principais', async () => {
    api.obterAnosComMultiplosVencedores.mockResolvedValue({ years: [] })
    api.obterEstudiosComContagemVitorias.mockResolvedValue({ studios: [] })
    api.obterIntervaloMaxMinVitoriaProdutores.mockResolvedValue({ min: [], max: [] })

    renderDashboard()

    expect(screen.getByText('List years with multiple winners')).toBeInTheDocument()
    expect(screen.getByText('Top 3 studios with winners')).toBeInTheDocument()
    expect(screen.getByText('Producer with longest and shortest interval between wins')).toBeInTheDocument()
    expect(screen.getByText('List movie winners by year')).toBeInTheDocument()
  })

  it('deve exibir dados de anos com múltiplos vencedores', async () => {
    const mockAnosData = {
      years: [
        { year: 1986, winnerCount: 2 },
        { year: 1990, winnerCount: 2 }
      ]
    }

    api.obterAnosComMultiplosVencedores.mockResolvedValue(mockAnosData)
    api.obterEstudiosComContagemVitorias.mockResolvedValue({ studios: [] })
    api.obterIntervaloMaxMinVitoriaProdutores.mockResolvedValue({ min: [], max: [] })

    renderDashboard()

    await waitFor(() => {
      expect(screen.getByText('1986')).toBeInTheDocument()
      expect(screen.getByText('1990')).toBeInTheDocument()
    })
  })

  it('deve exibir dados dos estúdios com mais vitórias', async () => {
    const mockEstudiosData = {
      studios: [
        { name: 'Columbia Pictures', winCount: 7 },
        { name: 'Paramount Pictures', winCount: 6 },
        { name: 'Warner Bros.', winCount: 5 }
      ]
    }

    api.obterAnosComMultiplosVencedores.mockResolvedValue({ years: [] })
    api.obterEstudiosComContagemVitorias.mockResolvedValue(mockEstudiosData)
    api.obterIntervaloMaxMinVitoriaProdutores.mockResolvedValue({ min: [], max: [] })

    renderDashboard()

    await waitFor(() => {
      expect(screen.getByText('Columbia Pictures')).toBeInTheDocument()
      expect(screen.getByText('Paramount Pictures')).toBeInTheDocument()
      expect(screen.getByText('Warner Bros.')).toBeInTheDocument()
    })
  })

})

