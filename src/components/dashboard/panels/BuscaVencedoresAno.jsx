import { useState } from 'react';
import DashboardCard from '@/components/ui/DashboardCard';
import DataTable from '@/components/ui/DataTable';
import ZebraTableRow from '@/components/ui/TableRow';
import SearchInput from '@/components/ui/SearchInput';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { obterVencedoresPorAno } from '@/services/api';

const BuscaVencedoresAno = () => {
  const [vencedoresAno, setVencedoresAno] = useState([]);
  const [carregandoVencedores, setCarregandoVencedores] = useState(false);
  const [erroVencedores, setErroVencedores] = useState('');

  const buscarVencedores = async (ano) => {
    if (!ano.trim()) {
      setErroVencedores('Por favor, informe um ano válido');
      return;
    }

    setCarregandoVencedores(true);
    setErroVencedores('');
    
    try {
      const dados = await obterVencedoresPorAno(ano);
      setVencedoresAno(Array.isArray(dados) ? dados : [dados]);
    } catch (erro) {
      console.error('Erro ao buscar vencedores por ano:', erro);
      setErroVencedores('Erro ao buscar vencedores. Verifique o ano informado.');
      setVencedoresAno([]);
    } finally {
      setCarregandoVencedores(false);
    }
  };

  const headers = ['Id', 'Year', 'Title'];

  return (
    <DashboardCard titulo="List movie winners by year">
      <div className="space-y-4">
        <SearchInput
          placeholder="Search by Year"
          type="number"
          onSearch={buscarVencedores}
          loading={carregandoVencedores}
        />

        {erroVencedores && (
          <Alert variant="destructive">
            <AlertDescription>{erroVencedores}</AlertDescription>
          </Alert>
        )}

        {vencedoresAno.length > 0 && (
          <DataTable headers={headers}>
            {vencedoresAno.map((filme, index) => (
              <ZebraTableRow
                key={filme.id}
                data={[filme.id, filme.year, filme.title]}
                index={index}
              />
            ))}
          </DataTable>
        )}
      </div>
    </DashboardCard>
  );
};

export default BuscaVencedoresAno;