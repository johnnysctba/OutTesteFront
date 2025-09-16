import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import IntervaloProdutores from '../IntervaloProdutores'

describe('IntervaloProdutores', () => {
  it('deve renderizar o título do painel', () => {
    const mockDados = { min: [], max: [] }
    render(<IntervaloProdutores dados={mockDados} carregando={false} />)
    
    expect(screen.getByText('Producer with longest and shortest interval between wins')).toBeInTheDocument()
  })

  it('deve exibir spinner de carregamento quando carregando é true', () => {
    const mockDados = { min: [], max: [] }
    render(<IntervaloProdutores dados={mockDados} carregando={true} />)
    
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()
  })

  it('deve renderizar os cabeçalhos das tabelas', () => {
    const mockDados = { min: [], max: [] }
    render(<IntervaloProdutores dados={mockDados} carregando={false} />)
    
    const headers = screen.getAllByText('Producer')
    expect(headers).toHaveLength(2) 
    
    expect(screen.getAllByText('Interval')).toHaveLength(2)
    expect(screen.getAllByText('Previous Year')).toHaveLength(2)
    expect(screen.getAllByText('Following Year')).toHaveLength(2)
  })

  it('deve renderizar seções de menor e maior intervalo', () => {
    const mockDados = { min: [], max: [] }
    render(<IntervaloProdutores dados={mockDados} carregando={false} />)
    
    expect(screen.getByText('Minimum')).toBeInTheDocument()
    expect(screen.getByText('Maximum')).toBeInTheDocument()
  })

  it('deve renderizar dados de produtores com menor intervalo', () => {
    const mockDados = {
      min: [
        {
          producer: 'Joel Silver',
          interval: 1,
          previousWin: 1990,
          followingWin: 1991
        }
      ],
      max: []
    }

    render(<IntervaloProdutores dados={mockDados} carregando={false} />)
    
    expect(screen.getByText('Joel Silver')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('1990')).toBeInTheDocument()
    expect(screen.getByText('1991')).toBeInTheDocument()
  })

  it('deve renderizar dados de produtores com maior intervalo', () => {
    const mockDados = {
      min: [],
      max: [
        {
          producer: 'Matthew Vaughn',
          interval: 13,
          previousWin: 2002,
          followingWin: 2015
        }
      ]
    }

    render(<IntervaloProdutores dados={mockDados} carregando={false} />)
    
    expect(screen.getByText('Matthew Vaughn')).toBeInTheDocument()
    expect(screen.getByText('13')).toBeInTheDocument()
    expect(screen.getByText('2002')).toBeInTheDocument()
    expect(screen.getByText('2015')).toBeInTheDocument()
  })

  it('deve renderizar múltiplos produtores em cada seção', () => {
    const mockDados = {
      min: [
        {
          producer: 'Joel Silver',
          interval: 1,
          previousWin: 1990,
          followingWin: 1991
        },
        {
          producer: 'Jerry Weintraub',
          interval: 2,
          previousWin: 1988,
          followingWin: 1990
        }
      ],
      max: [
        {
          producer: 'Matthew Vaughn',
          interval: 13,
          previousWin: 2002,
          followingWin: 2015
        },
        {
          producer: 'Buzz Feitshans',
          interval: 12,
          previousWin: 1985,
          followingWin: 1997
        }
      ]
    }

    render(<IntervaloProdutores dados={mockDados} carregando={false} />)
    
    expect(screen.getByText('Joel Silver')).toBeInTheDocument()
    expect(screen.getByText('Jerry Weintraub')).toBeInTheDocument()
    
    expect(screen.getByText('Matthew Vaughn')).toBeInTheDocument()
    expect(screen.getByText('Buzz Feitshans')).toBeInTheDocument()
  })

  it('deve renderizar tabelas vazias quando não há dados', () => {
    const mockDados = { min: [], max: [] }
    render(<IntervaloProdutores dados={mockDados} carregando={false} />)
    
    expect(screen.getByText('Minimum')).toBeInTheDocument()
    expect(screen.getByText('Maximum')).toBeInTheDocument()
    
    const rows = screen.queryAllByRole('row')
    expect(rows).toHaveLength(2) 
  })

  it('deve lidar com dados undefined ou null', () => {
    const mockDados = { min: undefined, max: null }
    
    expect(() => {
      render(<IntervaloProdutores dados={mockDados} carregando={false} />)
    }).not.toThrow()
    
    expect(screen.getByText('Minimum')).toBeInTheDocument()
    expect(screen.getByText('Maximum')).toBeInTheDocument()
  })
})

