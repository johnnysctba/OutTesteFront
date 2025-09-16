import DashboardCard from '@/components/ui/DashboardCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import DataTable from '@/components/ui/DataTable';
import ZebraTableRow from '@/components/ui/TableRow';

const TopEstudios = ({ dados, carregando }) => {
  const headers = ['Name', 'Win Count'];
  
  return (
    <DashboardCard titulo="Top 3 studios with winners">
      {carregando ? (
        <LoadingSpinner />
      ) : (
        <DataTable headers={headers}>
          {dados.map((estudio, index) => (
            <ZebraTableRow
              key={index}
              data={[estudio.name, estudio.winCount]}
              index={index}
            />
          ))}
        </DataTable>
      )}
    </DashboardCard>
  );
};

export default TopEstudios;