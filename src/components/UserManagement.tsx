import React, { useState } from "react";
import { 
  UserPlus, 
  IdCard, 
  Briefcase, 
  MapPin, 
  Calendar, 
  Search, 
  Trash2, 
  AlertOctagon, 
  CheckCircle2, 
  Clock, 
  Plus, 
  UserCheck, 
  X,
  Info,
  Building
} from "lucide-react";
import { Employee } from "../types";

// Standard operational sectors for consistency
const AVAILABLE_SECTORS = [
  "Galpão Principal / Usinagem",
  "Área de Soldagem",
  "Setor de Logística / Docas",
  "Escritório / Administrativo",
  "Instalações Externas / Manutenção",
  "Segurança do Trabalho (SESMT)"
];

interface UserManagementProps {
  employees: Employee[];
  onAddEmployee: (employee: Employee) => void;
  onRemoveEmployee: (id: string) => void;
}

export default function UserManagement({ 
  employees, 
  onAddEmployee, 
  onRemoveEmployee 
}: UserManagementProps) {
  // Navigation active filter
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<"todos" | "Válido" | "Vencido" | "Pendente">("todos");
  const [searchTerm, setSearchTerm] = useState("");

  // Form Registration States
  const [name, setName] = useState("");
  const [cpf, setCpf] = useState("");
  const [role, setRole] = useState("");
  const [sector, setSector] = useState(AVAILABLE_SECTORS[0]);
  const [asoStatus, setAsoStatus] = useState<Employee["asoStatus"]>("Válido");
  const [asoDueDate, setAsoDueDate] = useState(() => {
    // Default to one year from now
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    return d.toISOString().split("T")[0];
  });

  // Inline Notification banner
  const [notification, setNotification] = useState<{ message: string; type: "success" | "info" } | null>(null);

  const showNotification = (message: string, type: "success" | "info" = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Format CPF (xxx.xxx.xxx-xx)
  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);

    if (value.length > 9) {
      value = value.replace(/^(\d{3})(\d{3})(\d{3})(\d{1,2})$/, "$1.$2.$3-$4");
    } else if (value.length > 6) {
      value = value.replace(/^(\d{3})(\d{3})(\d{1,3})$/, "$1.$2.$3");
    } else if (value.length > 3) {
      value = value.replace(/^(\d{3})(\d{1,3})$/, "$1.$2");
    }
    setCpf(value);
  };

  // Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Por favor, preencha o Nome Completo.");
      return;
    }

    if (cpf.length < 14) {
      alert("Por favor, preencha um CPF válido no formato 000.000.000-00.");
      return;
    }

    if (!role.trim()) {
      alert("Por favor, preencha o Cargo ou Função.");
      return;
    }

    if (!asoDueDate) {
      alert("Por favor, insira a Data de Validade do ASO.");
      return;
    }

    // Creating the model instance
    const newEmployee: Employee = {
      id: `e-${Date.now()}`,
      name: name.trim(),
      cpf: cpf,
      role: role.trim(),
      sector: sector,
      asoStatus: asoStatus,
      asoDueDate: asoDueDate
    };

    onAddEmployee(newEmployee);
    showNotification(`Colaborador "${newEmployee.name}" cadastrado com sucesso!`);

    // Reset Form
    setName("");
    setCpf("");
    setRole("");
    setSector(AVAILABLE_SECTORS[0]);
    setAsoStatus("Válido");
    
    // Reset date to 1 year ahead
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    setAsoDueDate(d.toISOString().split("T")[0]);
  };

  // Stats Counters
  const totalCount = employees.length;
  const validCount = employees.filter(e => e.asoStatus === "Válido").length;
  const expiredCount = employees.filter(e => e.asoStatus === "Vencido").length;
  const pendingCount = employees.filter(e => e.asoStatus === "Pendente").length;

  // Filter employees
  const filteredEmployees = employees.filter(e => {
    const matchesSearch = 
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.cpf.includes(searchTerm) ||
      e.sector.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedStatusFilter === "todos") return matchesSearch;
    return matchesSearch && e.asoStatus === selectedStatusFilter;
  });

  return (
    <div className="space-y-6">
      
      {/* Title & Headline Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-sans font-medium tracking-tight text-slate-900 flex items-center gap-2">
          <UserPlus className="w-8 h-8 text-slate-950" />
          Cadastro e Gestão de Usuários
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed max-w-3xl">
          Registre novos colaboradores, gerencie fichas de cargos ocupacionais e audite o status médico regulamentar de seus exames periódicos (ASO) vinculados com o eSocial.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-3xs flex items-center gap-4">
          <div className="p-2.5 bg-slate-50 text-slate-755 rounded-lg">
            <UserCheck className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Total Monitorados</span>
            <strong className="text-2xl font-semibold text-slate-900 leading-tight block">{totalCount}</strong>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-3xs flex items-center gap-4">
          <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg">
            <CheckCircle2 className="w-5 h-5 font-bold" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">ASO em Conformidade</span>
            <strong className="text-2xl font-semibold text-emerald-750 leading-tight block">{validCount}</strong>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-3xs flex items-center gap-4">
          <div className="p-2.5 bg-red-50 text-red-650 rounded-lg">
            <AlertOctagon className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">ASO Vencidos</span>
            <strong className="text-2xl font-semibold text-red-700 leading-tight block">{expiredCount}</strong>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-3xs flex items-center gap-4">
          <div className="p-2.5 bg-amber-50 text-amber-655 rounded-lg">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">ASO Pendentes / Agenda</span>
            <strong className="text-2xl font-semibold text-amber-600 leading-tight block">{pendingCount}</strong>
          </div>
        </div>
      </div>

      {notification && (
        <div className={`p-4 rounded-xl flex items-center justify-between border ${
          notification.type === "success" 
            ? "bg-emerald-50 border-emerald-100 text-emerald-900 animate-slideDown" 
            : "bg-slate-50 border-slate-200 text-slate-900"
        }`}>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-semibold">{notification.message}</span>
          </div>
          <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-slate-600">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Interactive split content view */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Registration Form Column (5 cols) */}
        <div className="lg:col-span-4 bg-white border border-slate-150 rounded-xl p-5 space-y-5 shadow-xs">
          <div>
            <h3 className="font-sans font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-50 pb-2">
              <UserPlus className="w-4 h-4 text-slate-900" />
              Novo Registro de Usuário
            </h3>
            <p className="text-xs text-slate-400 mt-1">Preencha os dados do empregado para habilitar permissões de EPI e APR.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" id="register-employee-form">
            
            {/* Full Name */}
            <div className="space-y-1">
              <label htmlFor="reg-name" className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">Nome Completo do Colaborador *</label>
              <input
                id="reg-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: João da Silva Gomes"
                className="w-full border border-slate-200 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-slate-950 bg-slate-50/50"
                required
              />
            </div>

            {/* CPF */}
            <div className="space-y-1">
              <label htmlFor="reg-cpf" className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">CPF do Colaborador *</label>
              <div className="relative">
                <IdCard className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-cpf"
                  type="text"
                  value={cpf}
                  onChange={handleCpfChange}
                  placeholder="000.000.000-00"
                  className="w-full border border-slate-200 rounded-lg p-2.5 pl-9 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-slate-950 bg-slate-50/50"
                  required
                />
              </div>
            </div>

            {/* Role/Cargo */}
            <div className="space-y-1">
              <label htmlFor="reg-role" className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">Cargo / Função Técnica *</label>
              <div className="relative">
                <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-role"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Ex: Auxiliar de Manutenção"
                  className="w-full border border-slate-200 rounded-lg p-2.5 pl-9 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-slate-950 bg-slate-50/50"
                  required
                />
              </div>
            </div>

            {/* Operational Sector Option */}
            <div className="space-y-1">
              <label htmlFor="reg-sector" className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">Setor Operacional Ocupacional *</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  id="reg-sector"
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2.5 pl-9 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-slate-950 bg-slate-50/50 appearance-none"
                >
                  {AVAILABLE_SECTORS.map((sec, i) => (
                    <option key={i} value={sec}>{sec}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Medical Certification ASO Status */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">Urgência / Situação do Exame de ASO *</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  id="aso-valido-btn"
                  onClick={() => setAsoStatus("Válido")}
                  className={`py-2 px-1 rounded-lg text-center font-bold text-[10px] transition border flex flex-col items-center justify-center gap-1 ${
                    asoStatus === "Válido" 
                      ? "bg-emerald-50 border-emerald-400 text-emerald-800" 
                      : "border-slate-150 text-slate-600 bg-white hover:bg-slate-50"
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-650" />
                  <span>Válido</span>
                </button>

                <button
                  type="button"
                  id="aso-pendente-btn"
                  onClick={() => setAsoStatus("Pendente")}
                  className={`py-2 px-1 rounded-lg text-center font-bold text-[10px] transition border flex flex-col items-center justify-center gap-1 ${
                    asoStatus === "Pendente" 
                      ? "bg-amber-50 border-amber-400 text-amber-800" 
                      : "border-slate-150 text-slate-600 bg-white hover:bg-slate-50"
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 text-amber-550" />
                  <span>Agendado</span>
                </button>

                <button
                  type="button"
                  id="aso-vencido-btn"
                  onClick={() => setAsoStatus("Vencido")}
                  className={`py-2 px-1 rounded-lg text-center font-bold text-[10px] transition border flex flex-col items-center justify-center gap-1 ${
                    asoStatus === "Vencido" 
                      ? "bg-red-50 border-red-300 text-red-800" 
                      : "border-slate-150 text-slate-600 bg-white hover:bg-slate-50"
                  }`}
                >
                  <AlertOctagon className="w-3.5 h-3.5 text-red-650" />
                  <span>Vencido</span>
                </button>
              </div>
            </div>

            {/* ASO Exam Expiry datepicker */}
            <div className="space-y-1">
              <label htmlFor="reg-asodue" className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">Validade Próximo ASO Periódico *</label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-asodue"
                  type="date"
                  value={asoDueDate}
                  onChange={(e) => setAsoDueDate(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2.5 pl-9 text-xs focus:outline-none focus:ring-1 focus:ring-slate-950 bg-slate-50/50"
                  required
                />
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              id="submit-register-btn"
              className="w-full py-3 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition duration-150"
            >
              <Plus className="w-4 h-4" /> Cadastrar Colaborador
            </button>
          </form>

          <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-[11px] text-slate-500 leading-relaxed space-y-1">
            <strong className="font-bold flex items-center gap-1 text-slate-700">
              <Info className="w-3.5 h-3.5 text-slate-900" /> Vínculo eSocial S-2240
            </strong>
            <p>Os empregados cadastrados são disponibilizados instantaneamente para preenchimento de Termos de Entrega de EPI e Análises de Risco (APR).</p>
          </div>
        </div>

        {/* Database List / Active Employees Column (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-150 rounded-xl p-5 space-y-5 shadow-xs">
          
          {/* List Toolbar (Filters, Search) */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-150 pb-4">
            <div>
              <h3 className="font-sans font-bold text-slate-900 text-sm uppercase tracking-wider">
                Lista Ocupacional Geral (SESMT)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Filtre e audite colaboradores em vigência ou com exames pendentes.</p>
            </div>

            <div className="w-full md:w-auto flex flex-wrap gap-2">
              <div className="relative flex-1 md:w-56 min-w-[140px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Pesquisar..."
                  className="w-full border border-slate-200 rounded-lg p-1.5 pl-8.5 text-xs focus:outline-none focus:ring-1 focus:ring-slate-950"
                />
              </div>
            </div>
          </div>

          {/* Quick Filter tabs */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none border-b border-slate-50">
            <button
              onClick={() => setSelectedStatusFilter("todos")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition ${
                selectedStatusFilter === "todos" 
                  ? "bg-slate-950 text-white" 
                  : "bg-slate-50 text-slate-500 hover:bg-slate-100"
              }`}
            >
              Todos ({totalCount})
            </button>
            <button
              onClick={() => setSelectedStatusFilter("Válido")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition flex items-center gap-1 ${
                selectedStatusFilter === "Válido" 
                  ? "bg-emerald-600 text-white" 
                  : "bg-emerald-50 text-emerald-750 hover:bg-emerald-100"
              }`}
            >
              ASO Válido ({validCount})
            </button>
            <button
              onClick={() => setSelectedStatusFilter("Pendente")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition flex items-center gap-1 ${
                selectedStatusFilter === "Pendente" 
                  ? "bg-amber-500 text-white" 
                  : "bg-amber-50 text-amber-750 hover:bg-amber-100"
              }`}
            >
              Pendentes ({pendingCount})
            </button>
            <button
              onClick={() => setSelectedStatusFilter("Vencido")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition flex items-center gap-1 ${
                selectedStatusFilter === "Vencido" 
                  ? "bg-red-600 text-white" 
                  : "bg-red-50 text-red-750 hover:bg-red-100"
              }`}
            >
              Vencidos ({expiredCount})
            </button>
          </div>

          {/* Employees List view */}
          {filteredEmployees.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-slate-150 rounded-2xl bg-slate-50">
              <UserCheck className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <strong className="text-sm font-semibold text-slate-900 block">Nenhum colaborador encontrado</strong>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">Tente alterar os termos de busca ou cadastrar um novo profissional com o formulário lateral.</p>
            </div>
          ) : (
            <div className="overflow-x-auto border border-slate-150 rounded-xl">
              <table className="w-full text-left border-collapse text-xs font-sans">
                <thead>
                  <tr className="bg-slate-50/40 border-b border-slate-150 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-slate-510">
                    <th className="p-3">Nome / CPF</th>
                    <th className="p-3">Cargo / Setor</th>
                    <th className="p-3">ASO / Validade</th>
                    <th className="p-3 text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {filteredEmployees.map((emp) => {
                    const isASOExpired = emp.asoStatus === "Vencido";
                    const isASOPending = emp.asoStatus === "Pendente";
                    
                    return (
                      <tr key={emp.id} className="hover:bg-slate-50/30 transition-all duration-100" id={`emp-row-${emp.id}`}>
                        <td className="p-3">
                          <div className="space-y-0.5">
                            <strong className="text-xs font-bold text-slate-900 block font-sans">{emp.name}</strong>
                            <span className="text-[10.5px] text-slate-400 font-mono">CPF: {emp.cpf}</span>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1.5 text-slate-700 font-semibold font-sans">
                              {emp.role}
                            </div>
                            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1">
                              <Building className="w-3 h-3 text-slate-300" /> {emp.sector}
                            </span>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            <span className={`inline-flex items-center gap-1 font-bold tracking-wider text-[9px] uppercase px-1.5 py-0.5 rounded ${
                              emp.asoStatus === "Válido" 
                                ? "bg-emerald-50 text-emerald-850 border border-emerald-100" 
                                : emp.asoStatus === "Pendente"
                                  ? "bg-amber-50 text-amber-850 border border-amber-100"
                                  : "bg-red-50 text-red-850 border border-red-100"
                            }`}>
                              <span className={`h-1.5 w-1.5 rounded-full ${
                                emp.asoStatus === "Válido" 
                                  ? "bg-emerald-500" 
                                  : emp.asoStatus === "Pendente" 
                                    ? "bg-amber-500" 
                                    : "bg-red-500"
                              }`} />
                              {emp.asoStatus}
                            </span>
                            <span className="text-[10px] text-slate-450 font-mono block">
                              Vencimento: {new Date(emp.asoDueDate).toLocaleDateString("pt-BR")}
                            </span>
                          </div>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => {
                              if (confirm(`Tem certeza que deseja remover o colaborador "${emp.name}"? Isso revogará seu acesso temporário.`)) {
                                onRemoveEmployee(emp.id);
                              }
                            }}
                            className="p-1.5 text-slate-350 hover:text-red-700 hover:bg-slate-100 rounded-lg transition duration-150 inline-flex items-center gap-1 font-semibold"
                            title="Remover empregado"
                          >
                            <Trash2 className="w-4 h-4 cursor-pointer" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Legal guideline footnotes */}
          <div className="text-[10.5px] text-slate-400 leading-relaxed border-t border-slate-50 pt-4 flex gap-2 items-start bg-stone-50/20 p-2.5 rounded-lg">
            <AlertOctagon className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
            <p>Conforme determina a <strong>Portaria MTE nº 3.214/78 (NR-07)</strong>, a validade do ASO se dá pelos prazos de exames periódicos médicos, sendo responsabilidade do SESMT manter todos os colaboradores resgatados e atualizados.</p>
          </div>

        </div>

      </div>

    </div>
  );
}
