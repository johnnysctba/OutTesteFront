import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ZebraTableRow from '../TableRow'

describe('ZebraTableRow', () => {
  it('deve renderizar os dados fornecidos', () => {
    const data = ['João', '30', 'São Paulo']
    
    render(
      <table>
        <tbody>
          <ZebraTableRow data={data} index={0} />
        </tbody>
      </table>
    )
    
    expect(screen.getByText('João')).toBeInTheDocument()
    expect(screen.getByText('30')).toBeInTheDocument()
    expect(screen.getByText('São Paulo')).toBeInTheDocument()
  })

  it('deve aplicar estilo zebrado para índices pares', () => {
    const data = ['Teste']
    
    render(
      <table>
        <tbody>
          <ZebraTableRow data={data} index={0} />
        </tbody>
      </table>
    )
    
    const row = screen.getByRole('row')
    expect(row).toHaveClass('bg-white')
  })

  it('deve aplicar estilo zebrado para índices ímpares', () => {
    const data = ['Teste']
    
    render(
      <table>
        <tbody>
          <ZebraTableRow data={data} index={1} />
        </tbody>
      </table>
    )
    
    const row = screen.getByRole('row')
    expect(row).toHaveClass('bg-gray-50')
  })

  it('deve renderizar múltiplas colunas', () => {
    const data = ['ID', 'Nome', 'Email', 'Telefone']
    
    render(
      <table>
        <tbody>
          <ZebraTableRow data={data} index={0} />
        </tbody>
      </table>
    )
    
    const cells = screen.getAllByRole('cell')
    expect(cells).toHaveLength(4)
    
    expect(screen.getByText('ID')).toBeInTheDocument()
    expect(screen.getByText('Nome')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('Telefone')).toBeInTheDocument()
  })

  it('deve renderizar com array vazio', () => {
    render(
      <table>
        <tbody>
          <ZebraTableRow data={[]} index={0} />
        </tbody>
      </table>
    )
    
    const row = screen.getByRole('row')
    expect(row).toBeInTheDocument()
    
    const cells = screen.queryAllByRole('cell')
    expect(cells).toHaveLength(0)
  })

  it('deve aplicar classes CSS corretas nas células', () => {
    const data = ['Teste']
    
    render(
      <table>
        <tbody>
          <ZebraTableRow data={data} index={0} />
        </tbody>
      </table>
    )
    
    const cell = screen.getByRole('cell')
    expect(cell).toHaveClass('border', 'border-gray-200')
  })

  it('deve alternar cores corretamente para múltiplas linhas', () => {
    const data1 = ['Linha 1']
    const data2 = ['Linha 2']
    const data3 = ['Linha 3']
    
    render(
      <table>
        <tbody>
          <ZebraTableRow data={data1} index={0} />
          <ZebraTableRow data={data2} index={1} />
          <ZebraTableRow data={data3} index={2} />
        </tbody>
      </table>
    )
    
    const rows = screen.getAllByRole('row')
    
    expect(rows[0]).toHaveClass('bg-white')     
    expect(rows[1]).toHaveClass('bg-gray-50')  
    expect(rows[2]).toHaveClass('bg-white')     
  })

  it('deve renderizar dados com strings vazias', () => {
    const data = ['', 'Dados', '']
    
    render(
      <table>
        <tbody>
          <ZebraTableRow data={data} index={0} />
        </tbody>
      </table>
    )
    
    const cells = screen.getAllByRole('cell')
    expect(cells).toHaveLength(3)
    expect(screen.getByText('Dados')).toBeInTheDocument()
  })

  it('deve renderizar dados numéricos corretamente', () => {
    const data = [0, 123, -456, 78.9]
    
    render(
      <table>
        <tbody>
          <ZebraTableRow data={data} index={0} />
        </tbody>
      </table>
    )
    
    expect(screen.getByText('0')).toBeInTheDocument()
    expect(screen.getByText('123')).toBeInTheDocument()
    expect(screen.getByText('-456')).toBeInTheDocument()
    expect(screen.getByText('78.9')).toBeInTheDocument()
  })
})

