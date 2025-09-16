import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import DataTable from '../DataTable'

describe('DataTable', () => {
  it('deve renderizar os cabeçalhos fornecidos', () => {
    const headers = ['Nome', 'Idade', 'Cidade']
    
    render(
      <DataTable headers={headers}>
        <tr><td>João</td><td>30</td><td>São Paulo</td></tr>
      </DataTable>
    )
    
    expect(screen.getByText('Nome')).toBeInTheDocument()
    expect(screen.getByText('Idade')).toBeInTheDocument()
    expect(screen.getByText('Cidade')).toBeInTheDocument()
  })

  it('deve renderizar o conteúdo filho (linhas da tabela)', () => {
    const headers = ['Nome', 'Idade']
    
    render(
      <DataTable headers={headers}>
        <tr><td>João</td><td>30</td></tr>
        <tr><td>Maria</td><td>25</td></tr>
      </DataTable>
    )
    
    expect(screen.getByText('João')).toBeInTheDocument()
    expect(screen.getByText('30')).toBeInTheDocument()
    expect(screen.getByText('Maria')).toBeInTheDocument()
    expect(screen.getByText('25')).toBeInTheDocument()
  })

  it('deve renderizar tabela vazia quando não há filhos', () => {
    const headers = ['Nome', 'Idade']
    
    render(<DataTable headers={headers} />)
    
    expect(screen.getByText('Nome')).toBeInTheDocument()
    expect(screen.getByText('Idade')).toBeInTheDocument()
    
    const headerRow = screen.getByText('Nome').closest('tr')
    expect(headerRow).toBeInTheDocument()
  })

  it('deve aplicar estrutura de tabela correta', () => {
    const headers = ['Coluna 1']
    
    render(
      <DataTable headers={headers}>
        <tr><td>Dados</td></tr>
      </DataTable>
    )
    
    expect(screen.getByRole('table')).toBeInTheDocument()
    const columnHeader = screen.getByText('Coluna 1')
    expect(columnHeader).toBeInTheDocument()
  })

  it('deve renderizar múltiplos cabeçalhos', () => {
    const headers = ['ID', 'Nome', 'Email', 'Telefone', 'Endereço']
    
    render(<DataTable headers={headers} />)
    
    headers.forEach(header => {
      expect(screen.getByText(header)).toBeInTheDocument()
    })
  })

  it('deve aplicar classes CSS apropriadas', () => {
    const headers = ['Nome']
    
    render(
      <DataTable headers={headers}>
        <tr><td>Teste</td></tr>
      </DataTable>
    )
    
    const table = screen.getByRole('table')
    expect(table).toHaveClass('border', 'border-gray-200')
  })

  it('deve renderizar sem cabeçalhos quando array vazio é fornecido', () => {
    render(
      <DataTable headers={[]}>
        <tr><td>Dados sem cabeçalho</td></tr>
      </DataTable>
    )
    
    expect(screen.getByText('Dados sem cabeçalho')).toBeInTheDocument()
  })

  it('deve manter a estrutura mesmo com conteúdo complexo', () => {
    const headers = ['Ações', 'Status']
    
    render(
      <DataTable headers={headers}>
        <tr>
          <td>
            <button>Editar</button>
            <button>Excluir</button>
          </td>
          <td>
            <span className="status-active">Ativo</span>
          </td>
        </tr>
      </DataTable>
    )
    
    expect(screen.getByText('Editar')).toBeInTheDocument()
    expect(screen.getByText('Excluir')).toBeInTheDocument()
    expect(screen.getByText('Ativo')).toBeInTheDocument()
  })
})

