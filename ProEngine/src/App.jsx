import React, { useState, useEffect } from 'react';
import logoSistema from './assets/proengine-logo.png';
import {
  LayoutDashboard, Package, ClipboardCheck, ShieldAlert,
  Search, Filter, Plus, Moon, User, ChevronDown, Menu, Box,
  CheckCircle2, AlertTriangle, Clock, LogOut, Mail, Lock,
  Edit2, Trash2, UserPlus
} from 'lucide-react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ReferenceLine, Legend
} from "recharts";

// Importa as funções da API que criamos
import { getUsuarios, getMotores, getMedicoes, criarMotor } from './api';



// --- UI COMPONENTS ---

const Badge = ({ children, variant }) => {
  let colors = 'bg-gray-100 text-gray-800';
  if (variant === 'success' || variant === 'CONFORME') colors = 'bg-emerald-100 text-emerald-800';
  if (variant === 'danger' || variant === 'NAO_CONFORME') colors = 'bg-rose-100 text-rose-800';
  if (variant === 'warning') colors = 'bg-amber-100 text-amber-800';
  if (variant === 'admin') colors = 'bg-blue-900 text-white';
  if (variant === 'supervisor') colors = 'bg-cyan-400 text-white';
  if (variant === 'inspector') colors = 'bg-gray-500 text-white';

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${colors}`}>
      {children}
    </span>
  );
};

const ToggleSwitch = ({ checked }) => (
  <div className={`w-8 h-4 rounded-full flex items-center p-0.5 transition-colors ${checked ? 'bg-blue-600' : 'bg-gray-200'}`}>
    <div className={`w-3 h-3 rounded-full bg-white shadow-sm transform transition-transform ${checked ? 'translate-x-4' : 'translate-x-0'}`} />
  </div>
);

// --- SCREENS ---

const LoginScreen = ({ onLogin }) => {
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    // Ignora a API e faz o login direto com o nome que você digitou
    // Aceita qualquer usuário e qualquer senha para testes
    onLogin({
      nomeUsuario: nome || 'Usuario Teste',
      nome_usuario: nome || 'Usuario Teste'
    });
  };

  return (
    <div className="flex min-h-screen bg-white">
      <div className="hidden lg:flex w-1/2 bg-[#1c55b3] flex-col justify-center px-8 xl:px-16 text-white">
        <div className="mb-6 flex items-center space-x-2">
          <img src={logoSistema} alt="Logo do Sistema" className="h-56 xl:h-72 max-w-full w-auto object-contain" />
        </div>
        <h1 className="text-4xl font-bold mb-4 leading-tight">Monitoramento de<br />Motores Industriais</h1>
        <p className="text-blue-200 text-lg max-w-md">
          Acompanhe o estado dos motores, registre medições e indicadores de qualidade em tempo real.
        </p>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 bg-gray-50">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-5 sm:p-8 border border-gray-100 relative">
          <img src={logoSistema} alt="Logo ProEngine Q&A" className="lg:hidden mx-auto mb-6 h-auto w-40 object-contain" />
          <div className="mb-8 mt-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Entrar na plataforma</h2>
            <p className="text-gray-500 text-sm">Digite seu nome de usuário registrado no banco.</p>
          </div>

          {erro && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">{erro}</div>}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome de Usuário</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="text-gray-400" size={18} />
                </div>
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex: joao.silva"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="text-gray-400" size={18} />
                </div>
                <input
                  type="password"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Qualquer senha (temporário)"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading ? 'Entrando...' : 'Entrar →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const DashboardScreen = () => {
  const [medicoes, setMedicoes] = useState([]);
  const [motores, setMotores] = useState([]);

  useEffect(() => {
    getMedicoes().then(setMedicoes).catch(console.error);
    getMotores().then(setMotores).catch(console.error);
  }, []);

  // --- Indicadores (KPIs) ---
  const total = medicoes.length;
  const conformes = medicoes.filter((m) => {
    const status = (m.statusQualidade || m.status_qualidade || "").toUpperCase();
    return status === "CONFORME" || status === "APROVADO";
  }).length;
  const taxaAprovacao = total > 0 ? ((conformes / total) * 100).toFixed(1) : 0;
  const naoConformes = total - conformes;

  const somaConformidade = medicoes.reduce((acc, m) => {
    const val = Number(m.conformidadePorcentagem ?? m.conformidade_porcentagem ?? 0);
    return acc + val;
  }, 0);
  const mediaConformidade = total > 0 ? (somaConformidade / total).toFixed(1) : 0;

  // --- 1. Evolução da Conformidade (últimas 30 inspeções) ---
  const dadosEvolucao = [...medicoes].slice(-30).map((m, index) => {
    const dataRaw = m.dataHora || m.data_hora;
    const horaFormatada = dataRaw
      ? new Date(dataRaw).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      : `#${index + 1}`;
    return {
      label: horaFormatada,
      conformidade: Number(m.conformidadePorcentagem ?? m.conformidade_porcentagem ?? 0),
    };
  });

  // --- 2. Histograma de Faixas de Conformidade ---
  const faixas = { "0% - 25%": 0, "26% - 50%": 0, "51% - 75%": 0, "76% - 100%": 0 };
  medicoes.forEach((m) => {
    const val = Number(m.conformidadePorcentagem ?? m.conformidade_porcentagem ?? 0);
    if (val <= 25) faixas["0% - 25%"]++;
    else if (val <= 50) faixas["26% - 50%"]++;
    else if (val <= 75) faixas["51% - 75%"]++;
    else faixas["76% - 100%"]++;
  });
  const dadosFaixas = Object.entries(faixas).map(([faixa, quantidade]) => ({
    faixa,
    quantidade,
  }));

  // --- 3. Distribuição Dinâmica por Status Real (Rosca) ---
  const contagemStatus = {};
  medicoes.forEach((m) => {
    const status = (m.statusQualidade || m.status_qualidade || "DESCONHECIDO").toUpperCase();
    contagemStatus[status] = (contagemStatus[status] || 0) + 1;
  });
  const dadosStatus = Object.entries(contagemStatus).map(([name, value]) => ({
    name,
    value,
  }));

  const corPorStatus = (status) => {
    if (status.includes("CRÍTICO") || status.includes("CRITICO") || status.includes("NÃO")) return "#ef4444";
    if (status.includes("ALERTA") || status.includes("ATENÇÃO")) return "#f59e0b";
    if (status.includes("CONFORME") || status.includes("APROVADO") || status.includes("OK")) return "#10b981";
    return "#6366f1";
  };

  // --- 4. Distribuição da Frota por Estado do Motor ---
  const contagemEstados = {};
  motores.forEach((m) => {
    const estado = m.estadoMotor || m.estado_motor || "Não Informado";
    contagemEstados[estado] = (contagemEstados[estado] || 0) + 1;
  });
  const dadosEstadosMotores = Object.entries(contagemEstados).map(([estado, quantidade]) => ({
    estado,
    quantidade,
  }));

  return (
    <div className="space-y-6">
      {/* Cards de Indicadores (4 colunas completas) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-50 rounded-lg text-blue-600"><Box size={24} /></div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total de Medições</p>
            <p className="text-2xl font-bold text-gray-900">{total}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 rounded-lg text-emerald-600"><CheckCircle2 size={24} /></div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Taxa de Aprovação</p>
            <p className="text-2xl font-bold text-gray-900">{taxaAprovacao}%</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-rose-50 rounded-lg text-rose-500"><AlertTriangle size={24} /></div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Não Conformidades</p>
            <p className="text-2xl font-bold text-gray-900">{naoConformes}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600"><ClipboardCheck size={24} /></div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Média Conformidade</p>
            <p className="text-2xl font-bold text-gray-900">{mediaConformidade}%</p>
          </div>
        </div>
      </div>

      {/* Grid 2x2 de Gráficos Analíticos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico 1: Evolução da Conformidade */}
        <div className="min-w-0 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-800 mb-1">
            Evolução da Conformidade (%)
          </h3>
          <p className="text-xs text-gray-400 mb-4">
            Últimas 30 inspeções vs. Meta mínima (80%)
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dadosEvolucao}>
                <defs>
                  <linearGradient id="corConformidade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#9ca3af" }} />
                <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: "#9ca3af" }} />
                <Tooltip formatter={(value) => [`${value}%`, "Conformidade"]} />
                <ReferenceLine
                  y={80}
                  stroke="#10b981"
                  strokeDasharray="4 4"
                  label={{ value: "Meta 80%", position: "insideTopRight", fill: "#10b981", fontSize: 11 }}
                />
                <Area
                  type="monotone"
                  dataKey="conformidade"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#corConformidade)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 2: Histograma de Faixas */}
        <div className="min-w-0 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-800 mb-1">
            Medições por Faixa de Conformidade
          </h3>
          <p className="text-xs text-gray-400 mb-4">
            Distribuição de desempenho das {total} inspeções
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dadosFaixas}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="faixa" tick={{ fontSize: 11, fill: "#9ca3af" }} />
                <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} />
                <Tooltip formatter={(value) => [value, "Medições"]} />
                <Bar dataKey="quantidade" radius={[6, 6, 0, 0]}>
                  {dadosFaixas.map((entry, index) => (
                    <Cell
                      key={`cell-faixa-${index}`}
                      fill={["#ef4444", "#f97316", "#eab308", "#10b981"][index]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 3: Proporção por Status (Rosca) */}
        <div className="min-w-0 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-800 mb-1">
            Proporção por Status de Qualidade
          </h3>
          <p className="text-xs text-gray-400 mb-4">
            Classificação atual de todos os registros
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dadosStatus}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                >
                  {dadosStatus.map((entry, index) => (
                    <Cell key={`cell-status-${index}`} fill={corPorStatus(entry.name)} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value, "Registros"]} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 4: Frota por Estado do Motor */}
        <div className="min-w-0 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-800 mb-1">
            Frota por Estado do Motor
          </h3>
          <p className="text-xs text-gray-400 mb-4">
            Baseado nos {motores.length} motores cadastrados
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dadosEstadosMotores} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: "#9ca3af" }} />
                <YAxis dataKey="estado" type="category" width={90} tick={{ fontSize: 11, fill: "#4b5563" }} />
                <Tooltip formatter={(value) => [value, "Motores"]} />
                <Bar dataKey="quantidade" fill="#6366f1" radius={[0, 6, 6, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tabela de Últimas Medições */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-sm font-semibold text-gray-800">Últimas Medições (Inspeções)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[640px] w-full text-left text-sm text-gray-600">
            <thead className="text-xs text-gray-400 uppercase bg-gray-50/50">
              <tr>
                <th className="px-5 py-3 font-semibold">ID Reg</th>
                <th className="px-5 py-3 font-semibold">Data/Hora</th>
                <th className="px-5 py-3 font-semibold">Motor</th>
                <th className="px-5 py-3 font-semibold">Conformidade</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {medicoes.slice(0, 10).map((item) => {
                const conformidade =
                  item.conformidadePorcentagem ??
                  item.conformidade_porcentagem ??
                  item.conformidade_p ??
                  item.valor_medido ??
                  0;
                const status = (item.status_qualidade || item.statusQualidade || "DESCONHECIDO").toUpperCase();

                return (
                  <tr
                    key={item.id_registro || item.idRegistro || Math.random()}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-5 py-3 font-medium text-gray-900">
                      {item.id_registro || item.idRegistro}
                    </td>
                    <td className="px-5 py-3 text-xs">
                      {item.data_hora || item.dataHora}
                    </td>
                    <td className="px-5 py-3">
                      {item.estadoMoto || item.estado_moto || item.id_motor || item.idMotor || "-"}
                    </td>
                    <td className="px-5 py-3 font-medium">{conformidade}%</td>
                    <td className="px-5 py-3">
                      <Badge variant={status}>{status}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const MotoresScreen = () => {
  const [motores, setMotores] = useState([]);

  const [filtroEstado, setFiltroEstado] = useState("");
  const [filtroArquivo, setFiltroArquivo] = useState("");

  // Extrai automaticamente os Estados e Arquivos únicos que existem na tabela
  const estadosDisponiveis = [
    ...new Set(motores.map((m) => m.estadoMotor || m.estado_motor).filter(Boolean))
  ];
  const arquivosDisponiveis = [
    ...new Set(motores.map((m) => m.arquivoOrigem || m.arquivo_origem).filter(Boolean))
  ];

  // Aplica os filtros selecionados
  const motoresFiltrados = motores.filter((item) => {
    const estado = item.estadoMotor || item.estado_motor || "";
    const arquivo = item.arquivoOrigem || item.arquivo_origem || "";
    const bateEstado = filtroEstado === "" || estado === filtroEstado;
    const bateArquivo = filtroArquivo === "" || arquivo === filtroArquivo;
    return bateEstado && bateArquivo;
  });

  useEffect(() => {
    getMotores().then(setMotores).catch(console.error);
  }, []);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Barra de Filtros */}
        <div className="flex flex-wrap items-center gap-3 p-4 border-b border-gray-100">
          {/* Filtro por Estado */}
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os Estados</option>
            {estadosDisponiveis.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>

          {/* Filtro por Arquivo de Origem */}
          <select
            value={filtroArquivo}
            onChange={(e) => setFiltroArquivo(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os Arquivos</option>
            {arquivosDisponiveis.map((arquivo) => (
              <option key={arquivo} value={arquivo}>
                {arquivo}
              </option>
            ))}
          </select>

          {/* Botão para limpar */}
          {(filtroEstado || filtroArquivo) && (
            <button
              onClick={() => {
                setFiltroEstado("");
                setFiltroArquivo("");
              }}
              className="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              Limpar filtros
            </button>
          )}
        </div>

        {/* Tabela */}
        <div className="overflow-x-auto">
          <table className="min-w-[640px] w-full text-left text-sm text-gray-600">
            <thead className="text-xs text-gray-500 uppercase bg-gray-50/80 border-b border-gray-100">
              <tr>
                <th className="px-5 py-3.5 font-semibold">ID Motor</th>
                <th className="px-5 py-3.5 font-semibold">Estado</th>
                <th className="px-5 py-3.5 font-semibold">Arquivo de Origem</th>
                <th className="px-5 py-3.5 font-semibold">Data de Criação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {motoresFiltrados.map((item) => {
                const estado = item.estadoMotor || item.estado_motor;
                return (
                  <tr
                    key={item.idMotor || item.id_motor}
                    className="hover:bg-gray-50/50 transition-colors group"
                  >
                    <td className="px-5 py-3 font-medium text-gray-900">
                      {item.idMotor || item.id_motor}
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant={estado === "Cruzeiro" ? "success" : "warning"}>
                        {estado}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-gray-500">
                      {item.arquivoOrigem || item.arquivo_origem}
                    </td>
                    <td className="px-5 py-3 text-gray-500">
                      {item.createdAt ? new Date(item.createdAt).toLocaleString() : "N/A"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const NovoMotorScreen = ({ onSucesso }) => {
  const [estadoMotor, setEstadoMotor] = useState('');
  const [arquivoOrigem, setArquivoOrigem] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setSalvando(true);

    try {
      await criarMotor({
        estadoMotor: estadoMotor.trim(),
        arquivoOrigem: arquivoOrigem.trim(),
      });
      onSucesso(); // Volta para a lista de motores automaticamente
    } catch (err) {
      console.error(err);
      setErro('Erro ao cadastrar motor. Verifique a conexão com a API.');
    } finally {
      setSalvando(false);
    }
  };

  return (
    <div className="w-full max-w-2xl bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-1">Dados do Novo Motor</h2>
      <p className="text-xs text-gray-500 mb-6">
        O ID e a data de criação serão gerados automaticamente pelo banco.
      </p>

      {erro && (
        <div className="mb-4 p-3 bg-rose-50 text-rose-700 rounded-lg text-sm border border-rose-100">
          {erro}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Estado do Motor
          </label>
          <select
            value={estadoMotor}
            onChange={(e) => setEstadoMotor(e.target.value)}
            required
            className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" disabled>Selecione o estado...</option>
            <option value="Cruzeiro">Cruzeiro</option>
            <option value="Manutenção">Corte_de_Combustivel</option>
            <option value="Alerta">Carga_Maxima</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Arquivo de Origem
          </label>
          <input
            type="text"
            value={arquivoOrigem}
            onChange={(e) => setArquivoOrigem(e.target.value)}
            placeholder="Ex: dados_motor_01.csv"
            maxLength={100}
            required
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onSucesso}
            className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={salvando}
            className="w-full sm:w-auto px-5 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50"
          >
            {salvando ? 'Salvando...' : 'Cadastrar Motor'}
          </button>
        </div>
      </form>
    </div>
  );
};

const AdministracaoScreen = () => {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    getUsuarios().then(setUsuarios).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="text-sm font-bold text-gray-800">Usuários Cadastrados no Banco</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[480px] w-full text-left text-sm text-gray-600">
            <thead className="text-[10px] tracking-wider text-gray-500 uppercase bg-white border-b border-gray-100">
              <tr>
                <th className="px-5 py-3 font-semibold">ID</th>
                <th className="px-5 py-3 font-semibold">Nome de Usuário</th>
                <th className="px-5 py-3 font-semibold">Data de Cadastro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {usuarios.map((user) => (
                <tr key={user.idUsuario || user.id_usuario} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-5 py-3 font-semibold text-gray-900">{user.idUsuario || user.id_usuario}</td>
                  <td className="px-5 py-3">{user.nomeUsuario || user.nome_usuario}</td>
                  <td className="px-5 py-3">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- MAIN LAYOUT ---

export default function App() {
  const [usuarioLogado, setUsuarioLogado] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  if (!usuarioLogado) {
    return <LoginScreen onLogin={setUsuarioLogado} />;
  }

  const tabs = [
    { id: 'dashboard', label: 'Dashboard & Medições', icon: LayoutDashboard },
    { id: 'motores', label: 'Motores Registrados', icon: Package },
    { id: 'novo-motor', label: 'Cadastrar Motor', icon: Plus },
    { id: 'admin', label: 'Administração', icon: ShieldAlert },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardScreen />;
      case 'motores': return <MotoresScreen />;
      case 'admin': return <AdministracaoScreen />;
      case 'novo-motor': return <NovoMotorScreen onSucesso={() => setActiveTab('motores')} />;
      default: return <DashboardScreen />;
    }
  };

  const getPageInfo = () => {
    switch (activeTab) {
      case 'dashboard': return { title: 'Dashboard de Qualidade', subtitle: 'Visão geral das medições', action: null };
      case 'motores': return { title: 'Motores Registrados', subtitle: 'Lista do banco de dados', action: null };
      case 'admin': return { title: 'Administração', subtitle: 'Usuários do sistema', action: null };
      case 'novo-motor': return <NovoMotorScreen onSucesso={() => setActiveTab('motores')} />;
      default: return { title: '', subtitle: '' };
    }
  };

  const pageInfo = getPageInfo();

  return (
    <div className="flex min-h-screen lg:h-screen bg-[#f3f4f6] font-sans text-gray-900">
      {mobileNavOpen && (
        <button
          type="button"
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          aria-label="Fechar menu"
          onClick={() => setMobileNavOpen(false)}
        />
      )}
      <aside className={`fixed inset-y-0 left-0 z-30 flex w-64 shrink-0 flex-col bg-[#0a1e3f] text-white shadow-xl transition-transform duration-200 lg:static lg:translate-x-0 ${mobileNavOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <span className="text-xl font-bold tracking-tight">ProEngine <span className="text-orange-500">Q&A</span></span>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setMobileNavOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium ${isActive ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
              >
                <Icon className={`${isActive ? 'text-orange-500' : 'text-gray-400'}`} size={18} />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="min-h-16 bg-white border-b border-gray-200 flex items-center justify-between gap-3 px-3 sm:px-6 py-2 z-10 shadow-sm">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              className="shrink-0 rounded-md p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
              aria-label="Abrir menu"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-base sm:text-lg font-bold text-gray-800 leading-tight">{pageInfo.title}</h1>
              <p className="hidden sm:block text-xs text-gray-500">{pageInfo.subtitle}</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center">
            <button
              onClick={() => setUsuarioLogado(null)}
              className="flex items-center gap-2 hover:bg-gray-50 p-1.5 rounded-md transition-colors cursor-pointer"
              title="Sair"
              aria-label={`Sair, ${usuarioLogado.nomeUsuario || usuarioLogado.nome_usuario}`}
            >
              <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs">
                {usuarioLogado.nomeUsuario ? usuarioLogado.nomeUsuario.charAt(0).toUpperCase() : 'U'}
              </div>
              <span className="hidden sm:inline max-w-40 truncate text-sm font-medium text-gray-700">{usuarioLogado.nomeUsuario || usuarioLogado.nome_usuario}</span>
              <LogOut className="text-gray-400" size={16} />
            </button>
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-6">
          <div className="mx-auto max-w-7xl min-w-0">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}