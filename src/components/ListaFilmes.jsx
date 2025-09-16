import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2, ChevronLeft, ChevronRight, Filter, X } from 'lucide-react';
import { obterFilmes } from '../services/api';

const ListaFilmes = () => {
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  
  const [paginaAtual, setPaginaAtual] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [totalElementos, setTotalElementos] = useState(0);
  const [tamanhosPagina] = useState([10, 15, 20, 25]);
  const [tamanhoPagina, setTamanhoPagina] = useState(15);
  
  const [inputAno, setInputAno] = useState(''); 
  const [filtroAno, setFiltroAno] = useState(''); 
  const [filtroVencedor, setFiltroVencedor] = useState('');
  const timeoutRef = useRef(null);

  useEffect(() => {
    carregarFilmes();
  }, [paginaAtual, tamanhoPagina, filtroAno, filtroVencedor]);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(() => {
      setFiltroAno(inputAno);
      setPaginaAtual(0);
    }, 800);
    
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [inputAno]);

  const carregarFilmes = async () => {
    setCarregando(true);
    setErro('');
    
    try {
      const parametros = {
        pagina: paginaAtual,
        tamanho: tamanhoPagina,
      };
      
      if (filtroAno.trim()) {
        parametros.ano = filtroAno.trim();
      }
      
      if (filtroVencedor !== '' && filtroVencedor !== 'all') {
        parametros.vencedor = filtroVencedor === 'true';
      }
      
      const dados = await obterFilmes(parametros);
      
      setFilmes(dados.content || []);
      setTotalPaginas(dados.totalPages || 0);
      setTotalElementos(dados.totalElements || 0);
      
    } catch (erro) {
      console.error('Erro ao carregar filmes:', erro);
      setErro('Erro ao carregar a lista de filmes. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  };

  const aplicarFiltroVencedor = (valor) => {
    setFiltroVencedor(valor);
    setPaginaAtual(0);
  };

  const limparFiltros = () => {
    setInputAno('');
    setFiltroAno('');
    setFiltroVencedor('');
    setPaginaAtual(0);
  };

  const irParaPagina = (novaPagina) => {
    if (novaPagina >= 0 && novaPagina < totalPaginas) {
      setPaginaAtual(novaPagina);
    }
  };

  const alterarTamanhoPagina = (novoTamanho) => {
    setTamanhoPagina(parseInt(novoTamanho));
    setPaginaAtual(0);
  };

  const filtrosAtivos = filtroAno !== '' || (filtroVencedor !== '' && filtroVencedor !== 'all');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        
        {}
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {totalElementos} resultado{totalElementos !== 1 ? 's' : ''}
          </span>
          
          {filtrosAtivos && (
            <Button onClick={limparFiltros} variant="outline" size="sm">
              <X className="h-4 w-4 mr-1" />
              Limpar Filtros
            </Button>
          )}
        </div>
      </div>

      {}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              List movies
            </CardTitle>
            
            {}
            <div className="flex items-center gap-2">
              <Select value={tamanhoPagina.toString()} onValueChange={alterarTamanhoPagina}>
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {tamanhosPagina.map((tamanho) => (
                    <SelectItem key={tamanho} value={tamanho.toString()}>
                      {tamanho}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {carregando && paginaAtual === 0 ? (
            <div className="flex items-center justify-center py-8" role="status">
              <Loader2 className="h-8 w-8 animate-spin" data-testid="loader" />
            </div>
          ) : erro ? (
            <div className="text-center py-8 text-destructive">
              {erro}
            </div>
          ) : (
            <>
              {}
              <div className="overflow-x-auto rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-100">
                      <TableHead className="w-20">ID</TableHead>
                      <TableHead className="w-40">
                        <div className="flex flex-col">
                          <span className="font-semibold mb-1">Year</span>
                          <Input
                            type="number"
                            placeholder="Filter by year..."
                            value={inputAno}
                            onChange={(e) => setInputAno(e.target.value)}
                            className="h-8 bg-white border-gray-300"
                          />
                        </div>
                      </TableHead>
                      <TableHead className="min-w-60">
                        <span className="font-semibold">Title</span>
                      </TableHead>
                      <TableHead className="w-40">
                        <div className="flex flex-col">
                          <span className="font-semibold mb-1">Winner?</span>
                          <Select value={filtroVencedor} onValueChange={aplicarFiltroVencedor}>
                            <SelectTrigger className="h-8 bg-white border-gray-300">
                              <SelectValue placeholder="Yes/No" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">Yes/No</SelectItem>
                              <SelectItem value="true">Yes</SelectItem>
                              <SelectItem value="false">No</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filmes.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                          {filtrosAtivos 
                            ? "Nenhum filme encontrado com os filtros aplicados." 
                            : "Nenhum filme encontrado."
                          }
                        </TableCell>
                      </TableRow>
                    ) : (
                      filmes.map((filme, index) => (
                        <TableRow key={filme.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <TableCell className="font-medium">{filme.id}</TableCell>
                          <TableCell>{filme.year}</TableCell>
                          <TableCell className="font-medium">{filme.title}</TableCell>
                          <TableCell>
                            <Badge variant={filme.winner ? "default" : "secondary"}>
                              {filme.winner ? 'Sim' : 'Não'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {}
              {carregando && paginaAtual > 0 && (
                <div className="flex items-center justify-center py-4" role="status">
                  <Loader2 className="h-6 w-6 animate-spin mr-2" data-testid="loader" />
                  <span>Carregando...</span>
                </div>
              )}

              {}
              {totalPaginas > 1 && filmes.length > 0 && (
                <div className="flex items-center justify-between mt-4">
                  <div className="text-sm text-muted-foreground">
                    Página {paginaAtual + 1} de {totalPaginas}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => irParaPagina(paginaAtual - 1)}
                      disabled={paginaAtual === 0 || carregando}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Anterior
                    </Button>
                    
                    {}
                    <div className="flex gap-1">
                      {Array.from({ length: Math.min(5, totalPaginas) }, (_, i) => {
                        let numeroPagina;
                        if (totalPaginas <= 5) {
                          numeroPagina = i;
                        } else if (paginaAtual < 3) {
                          numeroPagina = i;
                        } else if (paginaAtual >= totalPaginas - 3) {
                          numeroPagina = totalPaginas - 5 + i;
                        } else {
                          numeroPagina = paginaAtual - 2 + i;
                        }
                        
                        return (
                          <Button
                            key={numeroPagina}
                            variant={numeroPagina === paginaAtual ? "default" : "outline"}
                            size="sm"
                            onClick={() => irParaPagina(numeroPagina)}
                            disabled={carregando}
                          >
                            {numeroPagina + 1}
                          </Button>
                        );
                      })}
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => irParaPagina(paginaAtual + 1)}
                      disabled={paginaAtual === totalPaginas - 1 || carregando}
                    >
                      Próxima
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ListaFilmes;