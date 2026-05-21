import React, { useState } from "react";
import { 
  ShieldAlert, 
  Layers, 
  FileCheck, 
  Activity, 
  BookOpen, 
  CheckCircle,
  Menu,
  X,
  User,
  ExternalLink,
  ClipboardCheck
} from "lucide-react";

import Dashboard from "./components/Dashboard";
import EpiManagement from "./components/EpiManagement";
import AprWizard from "./components/AprWizard";
import AIAssistant from "./components/AIAssistant";
import TrainingQuiz from "./components/TrainingQuiz";
import SafetyChecklists from "./components/SafetyChecklists";
import UserManagement from "./components/UserManagement";

import { Employee, EPIReceipt, SafetyAlert, SafetyDeviation, APRDocument } from "./types";

// Initial mock data to keep the playground robust and extremely practical
const INITIAL_EMPLOYEES: Employee[] = [
  { id: "e1", name: "José Pereira da Silva", cpf: "389.042.854-12", role: "Operador de Torno Mecânico", sector: "Galpão Principal / Usinagem", asoStatus: "Válido", asoDueDate: "2026-11-20" },
  { id: "e2", name: "Carlos Alberto Santos", cpf: "128.215.932-44", role: "Soldador de Estruturas", sector: "Área de Soldagem", asoStatus: "Válido", asoDueDate: "2026-10-15" },
  { id: "e3", name: "Ricardo Silva Rodrigues", cpf: "419.982.102-09", role: "Operador de Empilhadeira", sector: "Setor de Logística / Docas", asoStatus: "Vencido", asoDueDate: "2026-04-10" },
  { id: "e4", name: "Ana Souza de Jesus", cpf: "275.105.442-87", role: "Auxiliar de Almoxarifado", sector: "Setor de Logística / Docas", asoStatus: "Válido", asoDueDate: "2027-01-30" },
  { id: "e5", name: "Bruno Felipe Ramos", cpf: "512.330.128-00", role: "Técnico de Segurança do Trabalho", sector: "Segurança do Trabalho (SESMT)", asoStatus: "Válido", asoDueDate: "2026-12-05" },
];

const INITIAL_RECEIPTS: EPIReceipt[] = [
  {
    id: "rcpt-1",
    employeeName: "José Pereira da Silva",
    employeeCpf: "389.042.854-12",
    epiName: "Abafador Tipo Concha Confort (22dB)",
    caNumber: "28430",
    issueDate: "2026-03-01",
    expiryDate: "2027-03-01",
    verificationType: "facial",
    verificationToken: "EPI-S2240-XAF921-28430"
  },
  {
    id: "rcpt-2",
    employeeName: "Carlos Alberto Santos",
    employeeCpf: "128.215.932-44",
    epiName: "Luva de Raspa para Soldagem Química",
    caNumber: "31422",
    issueDate: "2026-05-18",
    expiryDate: "2026-07-02",
    verificationType: "signature",
    verificationToken: "EPI-S2240-ZPP104-31422"
  }
];

const INITIAL_ALERTS: SafetyAlert[] = [
  { id: "a1", title: "Treinamento NR-35 Vencendo", description: "O treinamento obrigatório de trabalho em altura está vencido para 5 trabalhadores do setor Logística.", severity: "critical", date: "2026-05-20", resolved: false, refNorm: "NR-35", costImpact: 25000 },
  { id: "a2", title: "C.A. Luva de Raspa Expirando", description: "O Certificado de Aprovação da Luva de Raspa (C.A. 31422) está próximo ao vencimento no estoque.", severity: "warning", date: "2026-05-21", resolved: false, refNorm: "NR-06", costImpact: 8000 },
  { id: "a3", title: "Renovação de ASO Periódico Pendente", description: "Ricardo Silva Rodrigues (Logística) está operando empilhadeira com exame ASO vencido há mais de 30 dias.", severity: "critical", date: "2026-05-18", resolved: false, refNorm: "NR-01", costImpact: 4000 }
];

const INITIAL_DEVIATIONS: SafetyDeviation[] = [
  { id: "d1", sector: "Área de Soldagem", description: "Arco elétrico exposto devido a fiação danificada no esmeril de bancada.", reportedBy: "Bruno Felipe", reportedAt: "2026-05-20T10:15:00Z", riskLevel: "Alto", status: "Pendente" },
  { id: "d2", sector: "Setor de Logística / Docas", description: "Paletes empilhados bloqueando o acesso direto à saída de emergência.", reportedBy: "Ana Souza", reportedAt: "2026-05-19T14:30:00Z", riskLevel: "Médio", status: "Resolvido", actionTaken: "Paletes removidos e área demarcada com tinta amarela refletiva." }
];

const INITIAL_APRS: APRDocument[] = [
  {
    id: "apr-1",
    title: "Conserto de Barramento em Cabine Primária",
    sector: "Galpão Usinagem C - Subestação",
    description: "Atividade de alta tensão para reaperto dos parafusos de sustentação dos conectores de cobre sob desenergização total do barramento.",
    hazards: ["Choque elétrico em partes energizadas expostas", "Queda de pessoas com diferença de nível (Altura)"],
    measures: ["Bloqueio e etiquetagem do painel elétrico de alimentação geral (LOTO)", "Uso obrigatório de cinto de segurança tipo paraquedista conectado ao cabo guia"],
    team: ["Carlos Alberto Santos", "Maurício Santos"],
    riskLevel: "Médio",
    approvedBy: "Bruno Felipe (Técnico SST)",
    createdAt: "2026-05-21T02:00:00Z"
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Playground state controllers
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [receipts, setReceipts] = useState<EPIReceipt[]>(INITIAL_RECEIPTS);

  const handleAddEmployee = (newEmployee: Employee) => {
    setEmployees(prev => [...prev, newEmployee]);
  };

  const handleRemoveEmployee = (id: string) => {
    setEmployees(prev => prev.filter(e => e.id !== id));
  };
  const [alerts, setAlerts] = useState<SafetyAlert[]>(INITIAL_ALERTS);
  const [deviations, setDeviations] = useState<SafetyDeviation[]>(INITIAL_DEVIATIONS);
  const [aprDocuments, setAprDocuments] = useState<APRDocument[]>(INITIAL_APRS);

  // Add handlers
  const handleAddReceipt = (newReceipt: EPIReceipt) => {
    setReceipts(prev => [newReceipt, ...prev]);
    // Auto-resolve stock C.A. alerts if we issue the equipment!
    if (newReceipt.caNumber === "31422") {
      setAlerts(prev => prev.map(a => a.id === "a2" ? { ...a, resolved: true } : a));
    }
  };

  const handleAddDeviation = (newDev: Omit<SafetyDeviation, "id" | "reportedAt" | "status">) => {
    const created: SafetyDeviation = {
      ...newDev,
      id: `dev-${Date.now()}`,
      reportedAt: new Date().toISOString(),
      status: "Pendente"
    };
    setDeviations(prev => [created, ...prev]);
  };

  const handleResolveDeviation = (id: string, action: string) => {
    setDeviations(prev => prev.map(d => d.id === id ? { ...d, status: "Resolvido", actionTaken: action } : d));
  };

  const handleAddApr = (newApr: APRDocument) => {
    setAprDocuments(prev => [newApr, ...prev]);
    // Auto-resolve height training alerts if an APR is emitted successfully with height hazards mitigated!
    if (newApr.hazards.some(h => h.includes("Altura"))) {
      setAlerts(prev => prev.map(a => a.id === "a1" ? { ...a, resolved: true } : a));
    }
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard do Gestor", icon: <Layers className="w-4 h-4" /> },
    { id: "usuarios", label: "Cadastro de Usuários", icon: <User className="w-4 h-4" /> },
    { id: "epi", label: "Controle de EPI", icon: <FileCheck className="w-4 h-4" /> },
    { id: "checklists", label: "Checklists & Modelos", icon: <ClipboardCheck className="w-4 h-4" /> },
    { id: "apr", label: "APR e PT Digital", icon: <Activity className="w-4 h-4" /> },
    { id: "normas", label: "Biblioteca / Assistente IA", icon: <BookOpen className="w-4 h-4" /> },
    { id: "trainings", label: "DDS & Capacitação", icon: <CheckCircle className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 leading-normal">
      {/* Top Main Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-3xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            
            {/* Logo and title */}
            <div className="flex items-center gap-3">
              <div className="bg-slate-950 text-white p-2 rounded-xl flex items-center justify-center shadow-sm">
                <ShieldAlert className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <span className="font-sans font-bold text-lg text-slate-900 leading-tight block">SafeOps AI</span>
                <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase block">Gestão de SST Inteligente</span>
              </div>
            </div>

            {/* Desktop Tabs */}
            <div className="hidden lg:flex items-center gap-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition duration-150 ${
                    activeTab === item.id 
                      ? "bg-slate-950 text-white font-semibold" 
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            {/* User credentials telemetry info */}
            <div className="hidden lg:flex items-center gap-3 border-l border-slate-200 pl-4 font-sans">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                <User className="w-4 h-4 text-slate-700" />
              </div>
              <div className="text-left leading-tight">
                <strong className="text-xs text-slate-800 block">Bruno Felipe</strong>
                <span className="text-[10px] text-slate-450 font-mono">Téc. OSH Líder - SESMT</span>
              </div>
            </div>

            {/* Mobile Hamburger toggle */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 hover:text-slate-900 p-2 rounded-lg hover:bg-slate-100 transition"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white py-2 px-3 space-y-1 shadow-md animate-fadeIn">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-3 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-3 transition ${
                  activeTab === item.id 
                    ? "bg-slate-950 text-white" 
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
            
            <div className="pt-3 border-t border-slate-100 flex items-center gap-3 px-3">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                <User className="w-4 h-4 text-slate-705" />
              </div>
              <div className="text-left leading-none">
                <strong className="text-xs text-slate-800 block">Bruno Felipe</strong>
                <span className="text-[10px] text-slate-400 font-mono">Registro MT: 41.520/SP</span>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Container Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === "dashboard" && (
          <Dashboard 
            employees={employees}
            alerts={alerts}
            deviations={deviations}
            onAddDeviation={handleAddDeviation}
            onResolveDeviation={handleResolveDeviation}
            onNavigateToTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === "usuarios" && (
          <UserManagement 
            employees={employees}
            onAddEmployee={handleAddEmployee}
            onRemoveEmployee={handleRemoveEmployee}
          />
        )}

        {activeTab === "epi" && (
          <EpiManagement 
            employees={employees}
            receipts={receipts}
            onAddReceipt={handleAddReceipt}
          />
        )}

        {activeTab === "apr" && (
          <AprWizard 
            aprDocuments={aprDocuments}
            onAddApr={handleAddApr}
          />
        )}

        {activeTab === "checklists" && (
          <SafetyChecklists />
        )}

        {activeTab === "normas" && (
          <AIAssistant />
        )}

        {activeTab === "trainings" && (
          <TrainingQuiz />
        )}

      </main>

      {/* Footer copyright legal disclaimer compliance blocks */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-400 font-sans space-y-1.5 mt-auto">
        <p>© 2026 SafeOps AI. Todos os direitos reservados. Atende aos requisitos da Portaria MTE nº 3.214/78.</p>
        <p className="text-[10px] text-slate-350">
          Esta plataforma gerencia condições ambientais de trabalho e eSocial (Eventos S-2240). 
          Parcerias de dados validadas MTE.
        </p>
      </footer>
    </div>
  );
}
