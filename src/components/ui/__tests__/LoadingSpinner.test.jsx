import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import LoadingSpinner from '../LoadingSpinner'

describe('LoadingSpinner', () => {
  it('deve renderizar o spinner', () => {
    render(<LoadingSpinner />)
    
    const spinner = screen.getByTestId('loading-spinner')
    expect(spinner).toBeInTheDocument()
  })

  it('deve aplicar tamanho padrão quando não especificado', () => {
    render(<LoadingSpinner />)
    
    const spinner = screen.getByTestId('loading-spinner')
    const icon = spinner.querySelector('svg')
    expect(icon).toHaveClass('h-6', 'w-6')
  })

  it('deve aplicar tamanho customizado', () => {
    render(<LoadingSpinner size={8} />)
    
    const spinner = screen.getByTestId('loading-spinner')
    const icon = spinner.querySelector('svg')
    expect(icon).toHaveClass('h-8', 'w-8')
  })

  it('deve aplicar classes CSS padrão', () => {
    render(<LoadingSpinner />)
    
    const spinner = screen.getByTestId('loading-spinner')
    expect(spinner).toHaveClass('flex', 'items-center', 'justify-center', 'py-4')
  })

  it('deve aplicar classes CSS customizadas', () => {
    render(<LoadingSpinner className="custom-class" />)
    
    const spinner = screen.getByTestId('loading-spinner')
    expect(spinner).toHaveClass('custom-class')
  })

  it('deve ter animação de rotação', () => {
    render(<LoadingSpinner />)
    
    const spinner = screen.getByTestId('loading-spinner')
    const icon = spinner.querySelector('svg')
    expect(icon).toHaveClass('animate-spin')
  })

  it('deve usar o ícone Loader2', () => {
    render(<LoadingSpinner />)
    
    const spinner = screen.getByTestId('loading-spinner')
    const icon = spinner.querySelector('svg')
    expect(icon).toBeInTheDocument()
  })

  it('deve combinar classes padrão com customizadas', () => {
    render(<LoadingSpinner size={4} className="bg-red-500 border" />)
    
    const spinner = screen.getByTestId('loading-spinner')
    expect(spinner).toHaveClass('flex', 'items-center', 'justify-center', 'py-4', 'bg-red-500', 'border')
    
    const icon = spinner.querySelector('svg')
    expect(icon).toHaveClass('h-4', 'w-4', 'animate-spin')
  })
})