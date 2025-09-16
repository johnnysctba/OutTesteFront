import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import DashboardCard from '../DashboardCard'

describe('DashboardCard', () => {
  it('deve renderizar o título fornecido', () => {
    render(
      <DashboardCard titulo="Título do Teste">
        <div>Conteúdo do teste</div>
      </DashboardCard>
    )
    
    expect(screen.getByText('Título do Teste')).toBeInTheDocument()
  })

  it('deve renderizar o conteúdo filho', () => {
    render(
      <DashboardCard titulo="Título">
        <div>Conteúdo do teste</div>
      </DashboardCard>
    )
    
    expect(screen.getByText('Conteúdo do teste')).toBeInTheDocument()
  })

  it('deve aplicar classes CSS padrão', () => {
    render(
      <DashboardCard titulo="Título">
        <div>Conteúdo</div>
      </DashboardCard>
    )
    
    const card = screen.getByText('Título').closest('.border')
    expect(card).toHaveClass('border', 'border-gray-200', 'shadow-sm')
  })

  it('deve aplicar classes CSS customizadas', () => {
    render(
      <DashboardCard titulo="Título" className="custom-class">
        <div>Conteúdo</div>
      </DashboardCard>
    )
    
    const card = screen.getByText('Título').closest('.border')
    expect(card).toHaveClass('custom-class')
  })

  it('deve ter estrutura de cabeçalho e conteúdo', () => {
    render(
      <DashboardCard titulo="Título do Card">
        <p>Conteúdo do card</p>
      </DashboardCard>
    )
    
    const header = screen.getByText('Título do Card').closest('[class*="bg-gray-100"]')
    expect(header).toBeInTheDocument()
    
    expect(screen.getByText('Conteúdo do card')).toBeInTheDocument()
  })

  it('deve renderizar múltiplos elementos filhos', () => {
    render(
      <DashboardCard titulo="Título">
        <div>Primeiro elemento</div>
        <div>Segundo elemento</div>
        <span>Terceiro elemento</span>
      </DashboardCard>
    )
    
    expect(screen.getByText('Primeiro elemento')).toBeInTheDocument()
    expect(screen.getByText('Segundo elemento')).toBeInTheDocument()
    expect(screen.getByText('Terceiro elemento')).toBeInTheDocument()
  })

  it('deve renderizar sem conteúdo filho', () => {
    render(<DashboardCard titulo="Título Vazio" />)
    
    expect(screen.getByText('Título Vazio')).toBeInTheDocument()
  })

  it('deve aplicar estilos de padding no conteúdo', () => {
    render(
      <DashboardCard titulo="Título">
        <div data-testid="content">Conteúdo</div>
      </DashboardCard>
    )
    
    const contentWrapper = screen.getByTestId('content').parentElement
    expect(contentWrapper).toHaveClass('p-4')
  })
})

