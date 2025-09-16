import { useState, useEffect } from 'react';
import {
  obterAnosComMultiplosVencedores,
  obterEstudiosComContagemVitorias,
  obterIntervaloMaxMinVitoriaProdutores
} from '@/services/api';

export const useDashboardData = () => {
  const [anosMultiplosVencedores, setAnosMultiplosVencedores] = useState([]);
  const [estudiosVitorias, setEstudiosVitorias] = useState([]);
  const [intervaloProdutores, setIntervaloProdutores] = useState({ min: [], max: [] });
  const [carregando, setCarregando] = useState({
    anos: true,
    estudios: true,
    produtores: true
  });

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      const [dadosAnos, dadosEstudios, dadosProdutores] = await Promise.all([
        obterAnosComMultiplosVencedores(),
        obterEstudiosComContagemVitorias(),
        obterIntervaloMaxMinVitoriaProdutores()
      ]);

      setAnosMultiplosVencedores(dadosAnos.years || []);
      setEstudiosVitorias((dadosEstudios.studios || []).slice(0, 3));
      setIntervaloProdutores(dadosProdutores);
      
      setCarregando({
        anos: false,
        estudios: false,
        produtores: false
      });
    } catch (erro) {
      console.error('Erro ao carregar dados do dashboard:', erro);
      setCarregando({
        anos: false,
        estudios: false,
        produtores: false
      });
    }
  };

  return {
    anosMultiplosVencedores,
    estudiosVitorias,
    intervaloProdutores,
    carregando
  };
};