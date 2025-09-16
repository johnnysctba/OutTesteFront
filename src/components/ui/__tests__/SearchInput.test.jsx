import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import SearchInput from '../SearchInput'

describe('SearchInput', () => {
  it('deve renderizar o label fornecido', () => {
    render(<SearchInput label="Buscar por ano" onSearch={() => {}} />)
    
    expect(screen.getByText('Buscar por ano')).toBeInTheDocument()
  })

  it('deve renderizar o placeholder fornecido', () => {
    render(<SearchInput placeholder="Digite o ano" onSearch={() => {}} />)
    
    expect(screen.getByPlaceholderText('Digite o ano')).toBeInTheDocument()
  })

  it('deve chamar onSearch quando botão é clicado', () => {
    const mockOnSearch = vi.fn()
    render(<SearchInput onSearch={mockOnSearch} />)
    
    const input = screen.getByRole('textbox')
    const button = screen.getByRole('button')
    
    fireEvent.change(input, { target: { value: '2018' } })
    fireEvent.click(button)
    
    expect(mockOnSearch).toHaveBeenCalledWith('2018')
  })

  it('deve chamar onSearch quando Enter é pressionado', () => {
    const mockOnSearch = vi.fn()
    render(<SearchInput onSearch={mockOnSearch} />)
    
    const input = screen.getByRole('textbox')
    
    fireEvent.change(input, { target: { value: '2018' } })
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })
    
    expect(mockOnSearch).toHaveBeenCalledWith('2018')
  })

  it('não deve chamar onSearch quando outras teclas são pressionadas', () => {
    const mockOnSearch = vi.fn()
    render(<SearchInput onSearch={mockOnSearch} />)
    
    const input = screen.getByRole('textbox')
    
    fireEvent.change(input, { target: { value: '2018' } })
    fireEvent.keyDown(input, { key: 'Tab', code: 'Tab' })
    fireEvent.keyDown(input, { key: 'Escape', code: 'Escape' })
    
    expect(mockOnSearch).not.toHaveBeenCalled()
  })

  it('deve atualizar o valor do input', () => {
    render(<SearchInput onSearch={() => {}} />)
    
    const input = screen.getByRole('textbox')
    
    fireEvent.change(input, { target: { value: '2018' } })
    
    expect(input.value).toBe('2018')
  })

  it('deve aplicar tipo de input customizado', () => {
    render(<SearchInput type="number" onSearch={() => {}} />)
    
    const input = screen.getByRole('spinbutton')
    expect(input).toHaveAttribute('type', 'number')
  })

  it('deve aplicar tipo text por padrão', () => {
    render(<SearchInput onSearch={() => {}} />)
    
    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('type', 'text')
  })

  it('deve exibir ícone de loading quando loading é true', () => {
    render(<SearchInput loading={true} onSearch={() => {}} />)
    
    const button = screen.getByRole('button')
    const loadingIcon = button.querySelector('.animate-spin')
    expect(loadingIcon).toBeInTheDocument()
  })

  it('deve desabilitar botão quando loading é true', () => {
    render(<SearchInput loading={true} onSearch={() => {}} />)
    
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
  })

  it('deve habilitar botão quando loading é false', () => {
    render(<SearchInput loading={false} onSearch={() => {}} />)
    
    const button = screen.getByRole('button')
    expect(button).not.toBeDisabled()
  })

  it('deve aplicar classes CSS customizadas', () => {
    const { container } = render(<SearchInput className="custom-class" onSearch={() => {}} />)
    
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('deve associar label com input usando htmlFor', () => {
    render(<SearchInput label="Buscar" onSearch={() => {}} />)
    
    const label = screen.getByText('Buscar')
    const input = screen.getByRole('textbox')
    
    expect(label).toHaveAttribute('for', 'search-input')
    expect(input).toHaveAttribute('id', 'search-input')
  })

  it('deve chamar onSearch com string vazia quando input está vazio', () => {
    const mockOnSearch = vi.fn()
    render(<SearchInput onSearch={mockOnSearch} />)
    
    const button = screen.getByRole('button')
    fireEvent.click(button)
    
    expect(mockOnSearch).toHaveBeenCalledWith('')
  })

  it('deve manter o valor do input após busca', () => {
    const mockOnSearch = vi.fn()
    render(<SearchInput onSearch={mockOnSearch} />)
    
    const input = screen.getByRole('textbox')
    const button = screen.getByRole('button')
    
    fireEvent.change(input, { target: { value: '2018' } })
    fireEvent.click(button)
    
    expect(input.value).toBe('2018')
    expect(mockOnSearch).toHaveBeenCalledWith('2018')
  })

  it('não deve quebrar quando label não é fornecida', () => {
    render(<SearchInput onSearch={() => {}} />)
    
    const input = screen.getByRole('textbox')
    expect(input).toBeInTheDocument()
  })
})