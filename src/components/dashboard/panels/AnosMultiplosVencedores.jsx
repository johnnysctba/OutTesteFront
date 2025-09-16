import DashboardCard from '@/components/ui/DashboardCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import DataTable from '@/components/ui/DataTable';
import ZebraTableRow from '@/components/ui/TableRow';

const AnosMultiplosVencedores = ({ dados, carregando }) => {
  const headers = ['Year', 'Win Count'];
  
  return (
    <DashboardCard titulo="List years with multiple winners">
      {carregando ? (
        <LoadingSpinner />
      ) : (
        <DataTable headers={headers}>
          {dados.map((item, index) => (
            <ZebraTableRow
              key={item.year}
              data={[item.year, item.winnerCount]}
              index={index}
            />
          ))}
        </DataTable>
      )}
    </DashboardCard>
  );
};

export default AnosMultiplosVencedores;