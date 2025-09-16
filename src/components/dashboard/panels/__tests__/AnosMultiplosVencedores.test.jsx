import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import AnosMultiplosVencedores from '../AnosMultiplosVencedores'

describe('AnosMultiplosVencedores', () => {
  it('deve renderizar o título do painel', () => {
    render(<AnosMultiplosVencedores dados={[]} carregando={false} />)
    
    expect(screen.getByText('List years with multiple winners')).toBeInTheDocument()
  })

  it('deve exibir spinner de carregamento quando carregando é true', () => {
    render(<AnosMultiplosVencedores dados={[]} carregando={true} />)
    
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()
  })

  it('deve renderizar os cabeçalhos da tabela', () => {
    render(<AnosMultiplosVencedores dados={[]} carregando={false} />)
    
    expect(screen.getByText('Year')).toBeInTheDocument()
    expect(screen.getByText('Win Count')).toBeInTheDocument()
  })

  it('deve renderizar dados dos anos com múltiplos vencedores', () => {
    const mockDados = [
      { year: 1986, winnerCount: 2 },
      { year: 1990, winnerCount: 2 },
      { year: 2015, winnerCount: 3 }
    ]

    render(<AnosMultiplosVencedores dados={mockDados} carregando={false} />)
    
    expect(screen.getByText('1986')).toBeInTheDocument()
    expect(screen.getByText('1990')).toBeInTheDocument()
    expect(screen.getByText('2015')).toBeInTheDocument()
    expect(screen.getAllByText('2')).toHaveLength(2)
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('deve renderizar tabela vazia quando não há dados', () => {
    render(<AnosMultiplosVencedores dados={[]} carregando={false} />)
    
    expect(screen.getByText('Year')).toBeInTheDocument()
    expect(screen.getByText('Win Count')).toBeInTheDocument()
    
    const rows = screen.queryAllByRole('row')
    expect(rows).toHaveLength(1) 
  })

})

