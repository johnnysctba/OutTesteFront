import DashboardCard from '@/components/ui/DashboardCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import DataTable from '@/components/ui/DataTable';
import ZebraTableRow from '@/components/ui/TableRow';

const IntervaloProdutores = ({ dados, carregando }) => {
  const headers = ['Producer', 'Interval', 'Previous Year', 'Following Year'];
  
  return (
    <DashboardCard titulo="Producer with longest and shortest interval between wins">
      {carregando ? (
        <LoadingSpinner />
      ) : (
        <div className="space-y-4">
                    {/* Maior intervalo */}
          <div>
            <h4 className="font-semibold mb-2 text-gray-700">Maximum</h4>
            <DataTable headers={headers}>
              {dados.max?.map((produtor, index) => (
                <ZebraTableRow
                  key={index}
                  data={[
                    produtor.producer,
                    produtor.interval,
                    produtor.previousWin,
                    produtor.followingWin
                  ]}
                  index={index}
                />
              ))}
            </DataTable>
          </div>
          {/* Menor intervalo */}
          <div>
            <h4 className="font-semibold mb-2 text-gray-700">Minimum</h4>
            <DataTable headers={headers}>
              {dados.min?.map((produtor, index) => (
                <ZebraTableRow
                  key={index}
                  data={[
                    produtor.producer,
                    produtor.interval,
                    produtor.previousWin,
                    produtor.followingWin
                  ]}
                  index={index}
                />
              ))}
            </DataTable>
          </div>
        </div>
      )}
    </DashboardCard>
  );
};

export default IntervaloProdutores;