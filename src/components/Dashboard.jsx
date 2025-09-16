import { useDashboardData } from '@/components/dashboard/hooks/useDashboardData';
import AnosMultiplosVencedores from '@/components/dashboard/panels/AnosMultiplosVencedores';
import TopEstudios from '@/components/dashboard/panels/TopEstudios';
import IntervaloProdutores from '@/components/dashboard/panels/IntervaloProdutores';
import BuscaVencedoresAno from '@/components/dashboard/panels/BuscaVencedoresAno';

const Dashboard = () => {
  const {
    anosMultiplosVencedores,
    estudiosVitorias,
    intervaloProdutores,
    carregando
  } = useDashboardData();

  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-foreground">Dashboard</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnosMultiplosVencedores 
          dados={anosMultiplosVencedores} 
          carregando={carregando.anos} 
        />
        
        <TopEstudios 
          dados={estudiosVitorias} 
          carregando={carregando.estudios} 
        />
        
        <IntervaloProdutores 
          dados={intervaloProdutores} 
          carregando={carregando.produtores} 
        />
        
        <BuscaVencedoresAno />
      </div>
    </div>
  );
};

export default Dashboard;