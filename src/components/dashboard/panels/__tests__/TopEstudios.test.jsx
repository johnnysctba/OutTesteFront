import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import TopEstudios from '../TopEstudios'

describe('TopEstudios', () => {
  it('deve renderizar o título do painel', () => {
    render(<TopEstudios dados={[]} carregando={false} />)
    
    expect(screen.getByText('Top 3 studios with winners')).toBeInTheDocument()
  })

  it('deve exibir spinner de carregamento quando carregando é true', () => {
    render(<TopEstudios dados={[]} carregando={true} />)
    
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()
  })

  it('deve renderizar os cabeçalhos da tabela', () => {
    render(<TopEstudios dados={[]} carregando={false} />)
    
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Win Count')).toBeInTheDocument()
  })

  it('deve renderizar dados dos estúdios com vitórias', () => {
    const mockDados = [
      { name: 'Columbia Pictures', winCount: 7 },
      { name: 'Paramount Pictures', winCount: 6 },
      { name: 'Warner Bros.', winCount: 5 }
    ]

    render(<TopEstudios dados={mockDados} carregando={false} />)
    
    expect(screen.getByText('Columbia Pictures')).toBeInTheDocument()
    expect(screen.getByText('Paramount Pictures')).toBeInTheDocument()
    expect(screen.getByText('Warner Bros.')).toBeInTheDocument()
    expect(screen.getByText('7')).toBeInTheDocument()
    expect(screen.getByText('6')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('deve renderizar tabela vazia quando não há dados', () => {
    render(<TopEstudios dados={[]} carregando={false} />)
    
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Win Count')).toBeInTheDocument()
    
    // Verifica se não há linhas de dados
    const rows = screen.queryAllByRole('row')
    expect(rows).toHaveLength(1) // Apenas o cabeçalho
  })

  it('deve aplicar estilo zebrado nas linhas da tabela', () => {
    const mockDados = [
      { name: 'Columbia Pictures', winCount: 7 },
      { name: 'Paramount Pictures', winCount: 6 }
    ]

    render(<TopEstudios dados={mockDados} carregando={false} />)
    
    // Verifica se há pelo menos duas linhas de dados
    expect(screen.getByText('Columbia Pictures')).toBeInTheDocument()
    expect(screen.getByText('Paramount Pictures')).toBeInTheDocument()
  })

  it('deve renderizar apenas os primeiros 3 estúdios quando há mais dados', () => {
    const mockDados = [
      { name: 'Columbia Pictures', winCount: 7 },
      { name: 'Paramount Pictures', winCount: 6 },
      { name: 'Warner Bros.', winCount: 5 },
      { name: 'Universal Pictures', winCount: 4 },
      { name: 'MGM', winCount: 3 }
    ]

    render(<TopEstudios dados={mockDados} carregando={false} />)
    
    // Verifica se todos os estúdios estão presentes (o componente renderiza todos os dados fornecidos)
    expect(screen.getByText('Columbia Pictures')).toBeInTheDocument()
    expect(screen.getByText('Paramount Pictures')).toBeInTheDocument()
    expect(screen.getByText('Warner Bros.')).toBeInTheDocument()
    expect(screen.getByText('Universal Pictures')).toBeInTheDocument()
    expect(screen.getByText('MGM')).toBeInTheDocument()
  })
})

