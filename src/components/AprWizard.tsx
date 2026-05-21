import React, { useState } from "react";
import { 
  Building2, 
  ShieldAlert, 
  Users, 
  Check, 
  FileText, 
  Activity, 
  X, 
  Plus, 
  Info, 
  ChevronRight, 
  FileSignature, 
  AlertTriangle,
  ClipboardList,
  Printer,
  Download,
  CheckSquare,
  Square,
  Award,
  ShieldCheck,
  Calendar,
  Lock,
  Sparkles,
  QrCode
} from "lucide-react";
import { APRHazard, APRMeasure, APRDocument } from "../types";

// Predefined OSH standard hazard lists for the interactive sheet (NR-1 Matrix)
const NR1_HAZARDS = [
  { id: "hnr1_1", label: "Queda de nível elevado (trabalho em altura com risco de fatalidade)", category: "Acidente" },
  { id: "hnr1_2", label: "Choque elétrico em partes vivas e barramentos energizados expostos", category: "Acidente" },
  { id: "hnr1_3", label: "Projeção de fragmentos incandescentes e fagulhas (soldagem/corte)", category: "Físico" },
  { id: "hnr1_4", label: "Inalação de fumos de chumbo, poeiras e vapores químicos asfixiantes", category: "Químico" },
  { id: "hnr1_5", label: "Postura ergonomicamente inadequada continuada e esforço físico elevado", category: "Ergonômico" },
  { id: "hnr1_6", label: "Exposição a ruído de impacto contínuo produzido por sopradores industriais", category: "Físico" },
  { id: "hnr1_7", label: "Prensamento, arrasto ou esmagamento de membros em polias e eixos rotativos", category: "Acidente" }
];

const NR1_MEASURES = [
  { id: "mnr1_1", label: "Adoção de cinto paraquedista conectado a cabo de aço/linha de vida independente", type: "PGR EPC/EPI" },
  { id: "mnr1_2", label: "Bloqueio elétrico completo das chaves via cadeado e tag de sinalização (LOTO)", type: "Procedimento" },
  { id: "mnr1_3", label: "Enclausuramento da foca por biombos incombustíveis de proteção contra fagulhas", type: "Controle Coletivo" },
  { id: "mnr1_4", label: "Uso obrigatório de máscara semifacial respiradora classe PFF2 para fumos industriais", type: "EPI Mandatório" },
  { id: "mnr1_5", label: "Instituição de sistema de pausas de 10 minutos para revezamento muscular ergonômico", type: "Administrativo" },
  { id: "mnr1_6", label: "Uso obrigatório de protetor auricular tipo plugue de silicone moldável de 19 dB", type: "EPI Mandatório" },
  { id: "mnr1_7", label: "Implementação de botoeira de parada rápida de emergência de acesso físico direto", type: "Dispositivo" }
];

// Presets for the interactive PDF sheet for exceptional usability
const APR_PRESETS = [
  {
    id: "preset_alt",
    name: "Serviço em Altura e Força (Padrão Cobertura)",
    title: "Manutenção de Calhas e Telhados do Galpão Sul",
    sector: "Galpão Principal - Coberturas Industriais",
    description: "Inspeção estrutural preventiva de telhas de policarbonato trincadas, limpeza de calhas obstruídas e instalação técnica de reforço em cabo guia metálico a 7,2m de altura.",
    hazards: ["hnr1_1", "hnr1_3", "hnr1_5"],
    measures: ["mnr1_1", "mnr1_3", "mnr1_5"],
    team: [
      { name: "Carlos Alberto Santos", cpf: "128.215.932-44", signed: true, timeSigned: "21/05/2026 09:12" },
      { name: "José Pereira da Silva", cpf: "389.042.854-12", signed: true, timeSigned: "21/05/2026 09:15" }
    ]
  },
  {
    id: "preset_ele",
    name: "Subestação de Alta Tensão (NR-10)",
    title: "Reforma Seccionadora e Reaperto de Barramentos 13.8kV",
    sector: "Instalações de Força - Subestação Elétrica Geral",
    description: "Substituição preventiva das garras seccionadoras primárias metálicas e limpeza de contaminantes isoladores de transformadores a óleo sob protocolo estrito de desligamento e rearme.",
    hazards: ["hnr1_2", "hnr1_6"],
    measures: ["mnr1_2", "mnr1_6"],
    team: [
      { name: "Maurício Santos", cpf: "440.109.221-70", signed: true, timeSigned: "21/05/2026 10:20" },
      { name: "Eduardo Souza", cpf: "441.201.332-90", signed: false, timeSigned: "" }
    ]
  },
  {
    id: "preset_conf",
    name: "Soldagem em Espaço Confinado (NR-33)",
    title: "Reparo de Revestimento Interno do Misturador de Tanque",
    sector: "Processamento Químico - Linha de Tanques B",
    description: "Corte localizado com eletrodo e remontagem soldada interna de chaparia metálica de misturador mecânico desenergizado em ambiente de baixa oxigenação.",
    hazards: ["hnr1_3", "hnr1_4", "hnr1_7"],
    measures: ["mnr1_3", "mnr1_4", "mnr1_7"],
    team: [
      { name: "Carlos Alberto Santos", cpf: "128.215.932-44", signed: true, timeSigned: "21/05/2026 11:30" },
      { name: "Eduardo Souza", cpf: "441.201.332-90", signed: true, timeSigned: "21/05/2026 11:42" }
    ]
  }
];

const WIZARD_HAZARDS_POOL: APRHazard[] = [
  { id: "h1", label: "Queda de pessoas com diferença de nível (Altura)", category: "Acidente" },
  { id: "h2", label: "Choque elétrico em partes energizadas expostas", category: "Acidente" },
  { id: "h3", label: "Queimaduras por soldagem ou respingos quentes", category: "Físico" },
  { id: "h4", label: "Queda de ferramentas ou materiais sobre transeuntes", category: "Acidente" },
  { id: "h5", label: "Inalação de gases tóxicos ou fumos metálicos", category: "Químico" },
  { id: "h6", label: "Exposição a ruído excessivo crônico de máquinas", category: "Físico" },
  { id: "h7", label: "Prensamento de membros ou esmagamento na máquina", category: "Acidente" },
];

const WIZARD_MEASURES_POOL: APRMeasure[] = [
  { id: "m1", label: "Uso obrigatório de cinto de segurança tipo paraquedista conectado ao cabo guia" },
  { id: "m2", label: "Bloqueio e etiquetagem do painel elétrico de alimentação geral (LOTO)" },
  { id: "m3", label: "Isolamento, sinalização e tapume preventivo da área abaixo da tarefa" },
  { id: "m4", label: "Utilização do exaustor local móvel para fumos metálicos na bancada" },
  { id: "m5", label: "Treinamentos em vigência de NR-35 (Altura) e NR-10 (Elétrica)" },
  { id: "m6", label: "Dispor de extintor de incêndio pressurizado tipo PQS de 4kg no local" },
  { id: "m7", label: "Presença constante do Técnico de Segurança como Vigia/Observador externo" },
];

interface AprWizardProps {
  aprDocuments: APRDocument[];
  onAddApr: (apr: APRDocument) => void;
}

export default function AprWizard({ aprDocuments, onAddApr }: AprWizardProps) {
  // Navigation tabs between the Wizard stepper and high-fidelity PDF Document
  const [activeTab, setActiveTab] = useState<"interactive-pdf" | "wizard-mode">("interactive-pdf");
  
  // 1) CLASSIC STEPPER WIZARD STATE
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState("Instalação de Rede de Alta Tensão em Cabine");
  const [sector, setSector] = useState("Galpão Usinagem C");
  const [description, setDescription] = useState("Atividade executada a 4,5 metros de altura para remoldagem de fixadores dos barramentos primários da cabine principal sob desenergização.");
  const [supervisor, setSupervisor] = useState("Bruno Felipe Ramos (Engenheiro de SST)");
  const [selectedHazards, setSelectedHazards] = useState<string[]>(["h1", "h2", "h4"]);
  const [selectedMeasures, setSelectedMeasures] = useState<string[]>(["m1", "m2", "m3", "m5"]);
  const [teamInput, setTeamInput] = useState("");
  const [teamList, setTeamList] = useState<string[]>(["Carlos Silva", "Eduardo Souza", "Maurício Santos"]);

  // 2) HIGH FIDELITY INTERACTIVE PDF DOCUMENT STATE (COMPLETE MODEL REPRESENTATION FOR NR-1)
  const [pdfTitle, setPdfTitle] = useState(APR_PRESETS[0].title);
  const [pdfSector, setPdfSector] = useState(APR_PRESETS[0].sector);
  const [pdfDescription, setPdfDescription] = useState(APR_PRESETS[0].description);
  const [pdfSupervisor, setPdfSupervisor] = useState("Bruno Felipe Ramos");
  const [pdfSupervisorReg, setPdfSupervisorReg] = useState("CREA-SP 5078512 / MT 42.100");
  const [pdfSupervisorApproved, setPdfSupervisorApproved] = useState(true);
  const [pdfApprovedTime, setPdfApprovedTime] = useState("21/05/2026 ás 09:30Z GMT-3");
  const [pdfCheckedHazards, setPdfCheckedHazards] = useState<string[]>(APR_PRESETS[0].hazards);
  const [pdfCheckedMeasures, setPdfCheckedMeasures] = useState<string[]>(APR_PRESETS[0].measures);
  const [pdfTeam, setPdfTeam] = useState<{ name: string; cpf: string; signed: boolean; timeSigned: string }[]>(APR_PRESETS[0].team);
  
  // Inline entry states for PDF team
  const [pdfNewWorker, setPdfNewWorker] = useState("");
  const [pdfNewCpf, setPdfNewCpf] = useState("");

  // Viewing published document modal
  const [viewingApr, setViewingApr] = useState<APRDocument | null>(null);

  // Switch presets inside Interactive PDF Builder
  const handleApplyPreset = (presetId: string) => {
    const found = APR_PRESETS.find(p => p.id === presetId);
    if (!found) return;
    setPdfTitle(found.title);
    setPdfSector(found.sector);
    setPdfDescription(found.description);
    setPdfCheckedHazards(found.hazards);
    setPdfCheckedMeasures(found.measures);
    setPdfTeam(found.team);
    setPdfSupervisorApproved(true);
    setPdfApprovedTime("21/05/2026 às 13:45Z GMT-3");
  };

  // Toggle checks on physical-like sheet tables
  const togglePdfHazard = (id: string) => {
    setPdfCheckedHazards(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const togglePdfMeasure = (id: string) => {
    setPdfCheckedMeasures(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // Add employee dynamic signature card inside PDF sheet
  const handleAddPdfWorker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pdfNewWorker.trim()) {
      alert("Escreva o nome do operário executante.");
      return;
    }
    const formattedCpf = pdfNewCpf.trim() || `${Math.floor(100 + Math.random() * 900)}.${Math.floor(100 + Math.random() * 900)}.${Math.floor(100 + Math.random() * 900)}-${Math.floor(10 + Math.random() * 90)}`;
    
    // Check duplicates
    if (pdfTeam.some(w => w.name.toLowerCase() === pdfNewWorker.trim().toLowerCase())) {
      alert("Este trabalhador já está anexado à folha da APR.");
      return;
    }

    setPdfTeam([
      ...pdfTeam,
      {
        name: pdfNewWorker.trim(),
        cpf: formattedCpf,
        signed: true,
        timeSigned: new Date().toLocaleDateString("pt-BR") + " " + new Date().toLocaleTimeString("pt-BR").substring(0, 5)
      }
    ]);
    setPdfNewWorker("");
    setPdfNewCpf("");
  };

  const handleRemovePdfWorker = (name: string) => {
    setPdfTeam(pdfTeam.filter(w => w.name !== name));
  };

  // Toggle specific worker signature in-sheet
  const toggleWorkerSignature = (index: number) => {
    setPdfTeam(prev => prev.map((item, idx) => {
      if (idx === index) {
        return {
          ...item,
          signed: !item.signed,
          timeSigned: !item.signed ? new Date().toLocaleDateString("pt-BR") + " " + new Date().toLocaleTimeString("pt-BR").substring(0, 5) : ""
        };
      }
      return item;
    }));
  };

  // Sign off as supervisor
  const handleSupervisorApprovalInSheet = () => {
    setPdfSupervisorApproved(true);
    setPdfApprovedTime(new Date().toLocaleDateString("pt-BR") + " às " + new Date().toLocaleTimeString("pt-BR").substring(0, 5) + " (Assinatura Eletrônica ativa)");
  };

  // Issue the Interactive PDF to safety registry
  const handleSaveInteractivePdf = () => {
    if (!pdfTitle.trim()) {
      alert("Incapaz de emitir: Preencha o título da atividade na folha.");
      return;
    }
    if (!pdfSector.trim()) {
      alert("Incapaz de emitir: Identifique o setor operacional de destino.");
      return;
    }
    if (pdfCheckedHazards.length === 0) {
      alert("Incapaz de obter validação de segurança: Marque pelos menos um risco ativo na folha.");
      return;
    }
    if (pdfCheckedMeasures.length === 0) {
      alert("Incapaz de atingir conformidade NR-1: Marque pelo menos uma medida mitigadora correspondente.");
      return;
    }
    if (pdfTeam.length === 0) {
      alert("Aviso legal: Vistas da equipe executante vazia. Insira trabalhadores aptos antes de liberar.");
      return;
    }
    if (!pdfSupervisorApproved) {
      alert("Documento requer aval: Libere o trabalho clicando no espaço de 'Aprovação do Supervisor SST' na parte inferior.");
      return;
    }

    // Determine balance
    let riskLevel: "Baixo" | "Médio" | "Alto" = "Médio";
    if (pdfCheckedHazards.length > 4 && pdfCheckedMeasures.length <= 3) {
      riskLevel = "Alto";
    } else if (pdfCheckedMeasures.length >= pdfCheckedHazards.length + 1) {
      riskLevel = "Baixo";
    }

    const newDoc: APRDocument = {
      id: `apr-${Date.now()}`,
      title: pdfTitle.trim(),
      sector: pdfSector.trim(),
      description: pdfDescription.trim(),
      hazards: pdfCheckedHazards.map(id => NR1_HAZARDS.find(h => h.id === id)?.label || ""),
      measures: pdfCheckedMeasures.map(id => NR1_MEASURES.find(m => m.id === id)?.label || ""),
      team: pdfTeam.map(w => w.name),
      riskLevel,
      approvedBy: `${pdfSupervisor.trim()} (${pdfSupervisorReg})`,
      createdAt: new Date().toISOString()
    };

    onAddApr(newDoc);
    alert(`APR PDF Oficial - "${newDoc.title}" - assinada, zipada e sincronizada com eSocial!`);
  };

  // Stepper wizards handler toggles
  const toggleHazard = (id: string) => {
    setSelectedHazards(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleMeasure = (id: string) => {
    setSelectedMeasures(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const addTeamMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamInput.trim()) return;
    if (teamList.includes(teamInput.trim())) return;
    setTeamList([...teamList, teamInput.trim()]);
    setTeamInput("");
  };

  const removeTeamMember = (name: string) => {
    setTeamList(teamList.filter(n => n !== name));
  };

  const handleFinishApr = () => {
    if (!title || !sector || !description) {
      alert("Preencha todos os campos essenciais do Passo 1.");
      return;
    }
    if (selectedHazards.length === 0) {
      alert("Identifique ao menos um risco de acidente (Passo 2).");
      return;
    }
    if (selectedMeasures.length === 0) {
      alert("Selecione ao menos um protocolo ou controle protetivo (Passo 3).");
      return;
    }
    if (teamList.length === 0) {
      alert("Vincule os trabalhadores executantes autorizados.");
      return;
    }

    let riskLevel: "Baixo" | "Médio" | "Alto" = "Médio";
    if (selectedHazards.length > 4 && selectedMeasures.length < 3) {
      riskLevel = "Alto";
    } else if (selectedMeasures.length >= selectedHazards.length + 1) {
      riskLevel = "Baixo";
    }

    const newDoc: APRDocument = {
      id: `apr-${Date.now()}`,
      title,
      sector,
      description,
      hazards: selectedHazards.map(id => WIZARD_HAZARDS_POOL.find(h => h.id === id)?.label || ""),
      measures: selectedMeasures.map(id => WIZARD_MEASURES_POOL.find(m => m.id === id)?.label || ""),
      team: teamList,
      riskLevel,
      approvedBy: supervisor,
      createdAt: new Date().toISOString()
    };

    onAddApr(newDoc);
    
    // Reset wizard
    setStep(1);
    setTitle("");
    setSector("Galpão Usinagem C");
    setDescription("");
    setSelectedHazards([]);
    setSelectedMeasures([]);
    setTeamList([]);
    alert(`APR Digital - "${newDoc.title}" - emitida com sucesso! Documento anexado ao histórico corporativo.`);
  };

  return (
    <div className="space-y-6">
      
      {/* Upper header overview - hidden in print */}
      <div className="space-y-1 print:hidden">
        <h1 className="text-3xl font-sans font-medium tracking-tight text-slate-900 flex items-center gap-2">
          <Activity className="w-8 h-8 text-orange-500" />
          APR e Permissão de Trabalho Digital
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed max-w-3xl">
          Elabore e imprima modelos oficiais de Análise Preliminar de Risco (APR) em conformidade estrita com as exigências da <strong>Norma Regulamentadora 1 (NR-01)</strong> e eSocial.
        </p>
      </div>

      {/* Main Tab bar - hidden in print */}
      <div className="bg-white border border-slate-100 rounded-xl p-2.5 flex items-center justify-between shadow-3xs flex-wrap md:flex-nowrap gap-4 print:hidden">
        <div className="flex gap-2 items-center">
          <button
            onClick={() => setActiveTab("interactive-pdf")}
            id="view-tab-pdf"
            className={`px-4 py-2 rounded-lg font-medium text-xs md:text-sm transition flex items-center gap-2 ${
              activeTab === "interactive-pdf" ? "bg-slate-950 text-white shadow-xs" : "hover:bg-slate-50 text-slate-600"
            }`}
          >
            <FileText className="w-4 h-4 text-emerald-400" />
            Modelo de PDF Interativo (Direto na Folha NR-1)
          </button>
          <button
            onClick={() => setActiveTab("wizard-mode")}
            id="view-tab-wizard"
            className={`px-4 py-2 rounded-lg font-medium text-xs md:text-sm transition flex items-center gap-2 ${
              activeTab === "wizard-mode" ? "bg-slate-950 text-white shadow-xs" : "hover:bg-slate-50 text-slate-600"
            }`}
          >
            <ClipboardList className="w-4 h-4 text-orange-400" />
            Assistente de Criação (Passo a Passo)
          </button>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <span className="text-[10px] font-mono leading-none bg-emerald-50 text-emerald-800 font-bold border border-emerald-100 uppercase rounded py-1 px-2 flex items-center gap-1 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5" /> PGR & eSocial S-2240 Pronto
          </span>
        </div>
      </div>

      {/* INTERACTIVE PDF TAB (DIRECT SHEET CANVAS) */}
      {activeTab === "interactive-pdf" && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          
          {/* Side Control Toolbox with Presets (4 cols) - hidden in print */}
          <div className="xl:col-span-4 bg-white border border-slate-150 rounded-xl p-5 space-y-6 print:hidden">
            <div>
              <h3 className="font-sans font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-50 pb-2">
                <Sparkles className="w-4 h-4 text-orange-500 animate-pulse" />
                Ajustes e Gabaritos de SST
              </h3>
              <p className="text-xs text-slate-400 mt-1">Carregue cenários comuns do Ministério do Trabalho para preencher a folha da APR instantaneamente.</p>
            </div>

            {/* Presets Grid Selector */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Modelos Rápidos da NR-1:</span>
              <div className="grid grid-cols-1 gap-2">
                {APR_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleApplyPreset(p.id)}
                    className="p-3 border border-slate-100 rounded-lg hover:border-slate-800 hover:bg-slate-50/50 text-left transition-all group flex justify-between items-center"
                  >
                    <div>
                      <strong className="text-slate-800 text-xs block font-bold group-hover:text-slate-950">{p.name}</strong>
                      <span className="text-[10px] text-slate-400 font-mono">NR-{p.id === "preset_alt" ? "35 Altura" : p.id === "preset_ele" ? "10 Elétrica" : "33 Confinado"}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-800 transition" />
                  </button>
                ))}
              </div>
            </div>

            {/* Add crew widget */}
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Incluir Integrante na Equipe Executante:</span>
              <form onSubmit={handleAddPdfWorker} className="space-y-2">
                <div>
                  <input
                    type="text"
                    value={pdfNewWorker}
                    onChange={(e) => setPdfNewWorker(e.target.value)}
                    placeholder="Nome completo do trabalhador"
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-slate-950"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={pdfNewCpf}
                    onChange={(e) => setPdfNewCpf(e.target.value)}
                    placeholder="CPF (vazio gera aleatório)"
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:ring-1 focus:ring-slate-950 font-mono"
                  />
                  <button
                    type="submit"
                    className="px-3 bg-slate-950 hover:bg-slate-800 rounded-lg text-white font-bold text-xs shrink-0 flex items-center justify-center transition"
                  >
                    <Plus className="w-4 h-4" /> Anexar
                  </button>
                </div>
              </form>
            </div>

            {/* Simulating actions button block */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <button
                onClick={() => setPdfTeam(prev => prev.map(w => ({ ...w, signed: true, timeSigned: "21/05/2026 14:02" })))}
                className="w-full py-2 border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 rounded-lg text-xs transition"
              >
                Colher Todas as Assinaturas Digitais da Equipe
              </button>
              
              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleSaveInteractivePdf}
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition"
                >
                  <FileSignature className="w-4 h-4" />
                  Salvar Registro APR
                </button>
                <button
                  onClick={() => window.print()}
                  className="py-3 px-4 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition"
                >
                  <Printer className="w-4 h-4" />
                  Imprimir PDF
                </button>
              </div>
            </div>

            <div className="bg-amber-50/40 border border-amber-100 rounded-xl p-3 text-[11px] text-amber-900 leading-relaxed space-y-1">
              <strong className="font-bold flex items-center gap-1">
                <Info className="w-3.5 h-3.5 text-amber-600" /> Dica de Exportação PDF
              </strong>
              <p>Ao clicar em <strong>Imprimir PDF</strong>, o SafeOps oculta este painel lateral de ajustes automaticamente para que apenas a folha oficial seja impressa perfeitamente em formato A4.</p>
            </div>
          </div>

          {/* DOCUMENT IN-SHEET A4 CANVAS (8 cols) - centered in print */}
          <div className="xl:col-span-8 bg-white border border-slate-300 rounded-2xl p-6 md:p-10 shadow-lg space-y-8 print:border-none print:shadow-none print:p-0 font-sans text-xs text-slate-900 max-w-3xl mx-auto w-full relative">
            
            {/* Sealed official double frame header */}
            <div className="border-2 border-double border-slate-800 p-4 space-y-1 text-center relative">
              {/* Security Shield badge watermark on right */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-10 font-mono text-right hidden sm:block">
                <ShieldAlert className="w-16 h-16 mx-auto text-slate-900" />
                <span className="text-[8px] font-bold block shrink-0">safeops:secure</span>
              </div>

              <div className="flex items-center justify-center gap-2 mb-2">
                <Award className="w-5 h-5 text-slate-800" />
                <span className="text-[10px] font-bold font-mono tracking-[0.2em] text-slate-600 uppercase">AUDITORIA DE SEGURANÇA E HIGIENE DO TRABALHO</span>
              </div>
              <h2 className="text-base md:text-lg font-bold text-slate-900 tracking-tight leading-none uppercase">Análise Preliminar de Risco (APR)</h2>
              <p className="text-[10px] text-slate-450 font-mono uppercase tracking-wider">Documento Oficial de Engenharia Legal e Prevenção • Evento eSocial S-2240</p>
            </div>

            {/* Section 1: Dados Administrativos (Direct typing inside labels) */}
            <div className="space-y-4">
              <h3 className="text-[11px] font-bold text-slate-900 uppercase font-mono border-b border-slate-800 pb-1 tracking-wider">
                1. Identificação Geral da Atividade (NR-1)
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Título da Operação Técnica:</label>
                  <input
                    type="text"
                    value={pdfTitle}
                    onChange={(e) => setPdfTitle(e.target.value)}
                    placeholder="Sem título definido"
                    className="w-full bg-slate-50/45 border-b border-dashed border-slate-350 focus:border-slate-800 focus:bg-white focus:outline-none py-1.5 px-2 text-xs font-bold transition duration-150 print:bg-transparent print:border-none print:px-0"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Setor / Localização Operacional:</label>
                  <input
                    type="text"
                    value={pdfSector}
                    onChange={(e) => setPdfSector(e.target.value)}
                    placeholder="Setor não demarcado"
                    className="w-full bg-slate-50/45 border-b border-dashed border-slate-350 focus:border-slate-800 focus:bg-white focus:outline-none py-1.5 px-2 text-xs font-bold transition duration-150 print:bg-transparent print:border-none print:px-0"
                  />
                </div>
              </div>

              <div className="space-y-1 pt-1">
                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Descrição Técnica Detalhada do Escopo do Trabalho:</label>
                <textarea
                  value={pdfDescription}
                  onChange={(e) => setPdfDescription(e.target.value)}
                  placeholder="Forneça a descrição detalhada passo-a-passo técnico de riscos de campo"
                  rows={3}
                  className="w-full bg-slate-50/45 border border-dashed border-slate-300 rounded-lg focus:border-slate-800 focus:bg-white focus:outline-none p-2 text-xs leading-relaxed transition font-serif resize-none print:bg-transparent print:border-none print:p-0 print:m-0"
                />
              </div>
            </div>

            {/* Section 2: Hazards identified with Interactive Interactive Checkboxes */}
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-slate-800 pb-1">
                <h3 className="text-[11px] font-bold text-slate-900 uppercase font-mono tracking-wider">
                  2. Perigos e Riscos de Acidentes Identificados (GGR)
                </h3>
                <span className="text-[9px] font-mono text-slate-450 italic print:hidden">Clique para marcar/desmarcar na folha</span>
              </div>

              {/* Grid lists of hazards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {NR1_HAZARDS.map((haz) => {
                  const isChecked = pdfCheckedHazards.includes(haz.id);
                  return (
                    <div
                      key={haz.id}
                      onClick={() => togglePdfHazard(haz.id)}
                      className={`p-2.5 border rounded-lg transition-all cursor-pointer flex items-start gap-2.5 select-none ${
                        isChecked 
                          ? "bg-amber-50/35 border-amber-400" 
                          : "border-slate-100 hover:border-slate-300"
                      }`}
                    >
                      <div className="shrink-0 mt-0.5 transition-transform duration-100 active:scale-95">
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4 text-amber-600 fill-amber-50" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-300" />
                        )}
                      </div>
                      <div className="leading-tight space-y-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[8px] tracking-wider font-mono font-bold uppercase bg-slate-100 text-slate-500 rounded px-1">
                            {haz.category}
                          </span>
                        </div>
                        <p className={`text-[11px] font-sans transition-colors ${isChecked ? "text-slate-900 font-medium" : "text-slate-500"}`}>
                          {haz.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Section 3: Control and mitigation measures with Interactive Checkboxes */}
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-slate-800 pb-1">
                <h3 className="text-[11px] font-bold text-slate-900 uppercase font-mono tracking-wider">
                  3. Medidas Protetivas e Controles Obrigatórios Emitidos
                </h3>
                <span className="text-[9px] font-mono text-slate-450 italic print:hidden">Prontidão exigida em campo</span>
              </div>

              {/* Grid lists of controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {NR1_MEASURES.map((meas) => {
                  const isChecked = pdfCheckedMeasures.includes(meas.id);
                  return (
                    <div
                      key={meas.id}
                      onClick={() => togglePdfMeasure(meas.id)}
                      className={`p-2.5 border rounded-lg transition-all cursor-pointer flex items-start gap-2.5 select-none ${
                        isChecked 
                          ? "bg-emerald-50/35 border-emerald-400" 
                          : "border-slate-100 hover:border-slate-300"
                      }`}
                    >
                      <div className="shrink-0 mt-0.5 transition-transform duration-100 active:scale-95">
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4 text-emerald-600 fill-emerald-50" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-300" />
                        )}
                      </div>
                      <div className="leading-tight space-y-0.5">
                        <div>
                          <span className="text-[8px] tracking-wider font-mono font-bold uppercase bg-slate-100 text-slate-500 rounded px-1">
                            {meas.type}
                          </span>
                        </div>
                        <p className={`text-[11px] font-sans transition-colors ${isChecked ? "text-slate-900 font-medium" : "text-slate-500"}`}>
                          {meas.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Section 4: Authorized execution team & active digital signatures */}
            <div className="space-y-3">
              <h3 className="text-[11px] font-bold text-slate-900 uppercase font-mono border-b border-slate-800 pb-1 tracking-wider">
                4. Equipe de Trabalho Autorizada & Assinatura Digital
              </h3>

              {pdfTeam.length === 0 ? (
                <p className="text-center italic text-slate-400 py-3">Nenhum operário vinculado nesta folha ainda. Utilize o painel esquerdo para incluir a equipe.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {pdfTeam.map((worker, idx) => (
                    <div 
                      key={idx}
                      className="border border-slate-150 p-2.5 rounded-lg space-y-2 bg-slate-50/40 relative flex flex-col justify-between"
                    >
                      {/* Delete button inline - hidden in print */}
                      <button
                        onClick={() => handleRemovePdfWorker(worker.name)}
                        className="absolute right-1 top-1 p-0.5 text-slate-350 hover:text-red-650 rounded hover:bg-slate-100 print:hidden transition"
                        title="Remover da equipe"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>

                      <div className="space-y-0.5 pr-4">
                        <strong className="text-xs text-slate-800 block leading-tight font-sans truncate">{worker.name}</strong>
                        <span className="text-[9px] text-slate-400 font-mono">CPF: {worker.cpf}</span>
                      </div>

                      {/* Signature simulation box */}
                      <div className="border-t border-slate-100 pt-2 flex flex-col space-y-1">
                        {worker.signed ? (
                          <div className="space-y-1 text-center bg-white border border-emerald-100 rounded p-1">
                            <span className="text-[8px] font-mono text-emerald-600 uppercase font-bold flex items-center justify-center gap-0.5">
                              <Lock className="w-2.5 h-2.5" /> Assinado Via OTP
                            </span>
                            <span className="font-serif text-[11px] text-zinc-700 font-extrabold tracking-wide block leading-none select-none italic text-center py-0.5">
                              {worker.name.split(" ").slice(0, 2).join(" ")}
                            </span>
                            <span className="text-[7.5px] text-slate-400 font-mono block leading-none">{worker.timeSigned}</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => toggleWorkerSignature(idx)}
                            className="w-full py-1.5 bg-slate-900 text-white font-bold text-[9px] hover:bg-slate-800 rounded font-mono flex items-center justify-center gap-1 transition print:hidden"
                          >
                            <FileSignature className="w-3 h-3 text-emerald-400" /> Coletar Assinatura
                          </button>
                        )}
                        <span className="text-[8.5px] text-emerald-700 block text-center font-bold">✓ APTO S-2240 (ASO ATIVO)</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Section 5: Legal supervisor approval signature stamp block */}
            <div className="pt-2">
              <h3 className="text-[11px] font-bold text-slate-900 uppercase font-mono border-b border-slate-800 pb-1 tracking-wider mb-3">
                5. Validação e Aprovação do Supervisor Técnico (SESMT)
              </h3>

              <div className="border border-slate-150 p-4 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4 bg-stone-50/20">
                
                {/* Supervisor details */}
                <div className="space-y-1.5 text-center md:text-left">
                  <div className="flex items-center gap-1.5 justify-center md:justify-start">
                    <Building2 className="w-4 h-4 text-slate-500" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Responsável Legal da Unidade:</span>
                  </div>
                  <div>
                    <input
                      type="text"
                      value={pdfSupervisor}
                      onChange={(e) => setPdfSupervisor(e.target.value)}
                      placeholder="Nome do supervisor de segurança"
                      className="text-xs font-bold text-slate-900 py-0.5 px-1 bg-transparent border-b border-dashed border-slate-205 focus:border-slate-800 focus:outline-none print:border-none print:px-0"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={pdfSupervisorReg}
                      onChange={(e) => setPdfSupervisorReg(e.target.value)}
                      placeholder="Registro MTE / CREA"
                      className="text-[10px] text-slate-500 py-0.5 px-1 bg-transparent border-b border-dashed border-slate-205 focus:border-slate-800 focus:outline-none font-mono print:border-none print:px-0"
                    />
                  </div>
                </div>

                {/* Stamping validation section */}
                <div className="shrink-0">
                  {pdfSupervisorApproved ? (
                    <div className="bg-emerald-50 border border-emerald-300 p-3 rounded-xl max-w-xs flex items-center gap-3 relative overflow-hidden animate-fadeIn shadow-3xs">
                      
                      {/* Crest pattern */}
                      <div className="absolute right-0 bottom-0 opacity-5 shrink-0">
                        <Award className="w-16 h-16 text-emerald-800 text-right" />
                      </div>

                      <QrCode className="w-10 h-10 text-emerald-800 shrink-0 bg-white p-0.5 rounded border border-emerald-200" />
                      <div className="space-y-0.5 text-left leading-none font-mono">
                        <span className="text-[7.5px] font-black text-emerald-805 uppercase tracking-widest block bg-emerald-100 px-1 py-0.5 w-max rounded mb-0.5">APROVADO & LIBERADO</span>
                        <strong className="text-[10px] text-emerald-900 block font-black leading-tight">CHAVE CERTIFICADORA SST:</strong>
                        <span className="text-[8.5px] text-slate-500 block truncate leading-none">NR1-eS_S2240_v928C1</span>
                        <span className="text-[8px] text-slate-400 block max-w-[155px] font-sans mt-0.5">{pdfApprovedTime}</span>
                      </div>

                      {/* Action to revoke on ui - hidden in print */}
                      <button
                        onClick={() => setPdfSupervisorApproved(false)}
                        className="absolute top-1 right-1 p-0.5 text-slate-400 hover:text-red-700 bg-emerald-100/50 hover:bg-red-50 rounded print:hidden transition"
                        title="Remover carimbo"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSupervisorApprovalInSheet}
                      className="px-5 py-3 bg-slate-950 hover:bg-slate-800 text-white hover:scale-101 border border-slate-855 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm transition print:hidden"
                    >
                      <FileSignature className="w-4 h-4 text-emerald-400" /> Assinar & Liberar Trabalho Geral
                    </button>
                  )}
                </div>

              </div>
            </div>

            {/* Official legal footer print lines */}
            <div className="text-center font-mono text-[8px] text-slate-400 border-t border-slate-100 pt-5 space-y-1 mt-6">
              <span className="block font-black">VALIDADO VIA BLOCKCHAIN LEGAL SAFEOPS-SST • CHAVE DE AUDITORIA: MTE-REF-PORT_3214-S2240</span>
              <p>Os executantes declaram que foram devidamente instruídos em DDS preventiva sobre cada risco assinalado nesta folha sob a NR-1 Geral.</p>
              <p className="text-[7.5px] text-slate-350">A via original eletrônica deste documento de SST permanecerá arquivada digitalmente por 20 (vinte) anos fiscais regulamentares.</p>
            </div>

          </div>

        </div>
      )}

      {/* CLASSIC STEP-BY-STEP STEPPER FORM */}
      {activeTab === "wizard-mode" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 print:hidden">
          
          {/* Left Column: Wizard Steps (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Form Step Nav */}
            <div className="bg-white border border-slate-100 rounded-xl p-3 flex justify-between items-center text-xs md:text-sm shadow-3xs">
              <button 
                onClick={() => setStep(1)}
                className={`px-3 py-1.5 rounded-lg font-medium transition ${
                  step === 1 ? "bg-slate-950 text-white" : "hover:bg-slate-50 text-slate-600"
                }`}
              >
                1. Escopo da Tarefa
              </button>
              <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
              <button 
                onClick={() => setStep(2)}
                className={`px-3 py-1.5 rounded-lg font-medium transition ${
                  step === 2 ? "bg-slate-950 text-white" : "hover:bg-slate-50 text-slate-600"
                }`}
              >
                2. Riscos Ativos
              </button>
              <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
              <button 
                onClick={() => setStep(3)}
                className={`px-3 py-1.5 rounded-lg font-medium transition ${
                  step === 3 ? "bg-slate-950 text-white" : "hover:bg-slate-50 text-slate-600"
                }`}
              >
                3. Medidas Protetivas
              </button>
              <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
              <button 
                onClick={() => setStep(4)}
                className={`px-3 py-1.5 rounded-lg font-medium transition ${
                  step === 4 ? "bg-slate-950 text-white" : "hover:bg-slate-50 text-slate-600"
                }`}
              >
                4. Equipe & Assinar
              </button>
            </div>

            {/* Active Wizard Slate */}
            <div className="bg-white border border-slate-100 rounded-xl shadow-xs p-6 space-y-6">
              
              {step === 1 && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="border-b border-slate-100 pb-2">
                    <h3 className="font-sans font-semibold text-slate-900 text-md">Passo 1: Escopo e Dados Administrativos de Campo</h3>
                    <p className="text-xs text-slate-400">Identifique onde, o que e sob qual supervisão técnica a atividade perigosa acontecerá</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Título da Atividade Operacional</label>
                      <input 
                        type="text" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Ex: Limpeza técnica do poço do elevador de cargas"
                        className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950 font-semibold text-slate-802"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Setor / Locação Específica</label>
                        <input 
                          type="text" 
                          value={sector}
                          onChange={(e) => setSector(e.target.value)}
                          placeholder="Ex: Almoxarifado central - Pavimento 2"
                          className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Supervisor de Segurança</label>
                        <input 
                          type="text" 
                          value={supervisor}
                          onChange={(e) => setSupervisor(e.target.value)}
                          placeholder="Ex: Ricardo Mendes - Técnico SST"
                          className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Descrição Detalhada do Trabalho de Risco</label>
                      <textarea 
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Descreva de forma concisa cada passo técnico da tarefa, do isolamento inicial à desmobilização pós-serviço."
                        rows={4}
                        className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950 leading-relaxed"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="border-b border-slate-100 pb-2">
                    <h3 className="font-sans font-semibold text-slate-900 text-md">Passo 2: Investigação e Identificação de Riscos de Plantão</h3>
                    <p className="text-xs text-slate-400">Assinale quais ameaças à integridade física estão presentes na tarefa</p>
                  </div>

                  <div className="space-y-2.5">
                    {WIZARD_HAZARDS_POOL.map((haz) => (
                      <div 
                        key={haz.id}
                        onClick={() => toggleHazard(haz.id)}
                        className={`p-3.5 border rounded-lg cursor-pointer transition flex items-center justify-between ${
                          selectedHazards.includes(haz.id) 
                            ? "border-amber-400 bg-amber-50/20" 
                            : "border-slate-100 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`h-5 w-5 rounded border flex items-center justify-center shrink-0 ${
                            selectedHazards.includes(haz.id) ? "bg-amber-500 border-amber-500 text-white" : "border-slate-300"
                          }`}>
                            {selectedHazards.includes(haz.id) && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <span className="text-sm font-sans font-medium text-slate-800">{haz.label}</span>
                        </div>
                        <span className="text-[10px] font-mono font-bold uppercase py-0.5 px-1.5 bg-slate-100 text-slate-500 rounded-sm">
                          {haz.category}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="border-b border-slate-100 pb-2">
                    <h3 className="font-sans font-semibold text-slate-900 text-md">Passo 3: Estabelecimento de Mitigações e Proteções de Segurança</h3>
                    <p className="text-xs text-slate-400">Quais controles serão implantados antes do início dos serviços de campo?</p>
                  </div>

                  <div className="space-y-2.5">
                    {WIZARD_MEASURES_POOL.map((meas) => (
                      <div 
                        key={meas.id}
                        onClick={() => toggleMeasure(meas.id)}
                        className={`p-3.5 border rounded-lg cursor-pointer transition flex items-center gap-3 ${
                          selectedMeasures.includes(meas.id) 
                            ? "border-emerald-400 bg-emerald-50/20" 
                            : "border-slate-100 hover:bg-slate-50"
                        }`}
                      >
                        <div className={`h-5 w-5 rounded border flex items-center justify-center shrink-0 ${
                          selectedMeasures.includes(meas.id) ? "bg-emerald-500 border-emerald-500 text-white" : "border-slate-300"
                        }`}>
                          {selectedMeasures.includes(meas.id) && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className="text-sm font-sans font-medium text-slate-800 leading-tight">{meas.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="border-b border-slate-100 pb-2">
                    <h3 className="font-sans font-semibold text-slate-900 text-md">Passo 4: Vinculação de Profissionais Executantes</h3>
                    <p className="text-xs text-slate-400">Insira e autorize o nome dos profissionais qualificados no campo para assinar a permissão de trabalho</p>
                  </div>

                  <form onSubmit={addTeamMember} className="flex gap-2">
                    <input 
                      type="text" 
                      value={teamInput}
                      onChange={(e) => setTeamInput(e.target.value)}
                      placeholder="Nome do Operário (Ex: Carlos André)"
                      className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950"
                    />
                    <button 
                      type="submit"
                      className="px-4 bg-slate-950 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shrink-0 transition"
                    >
                      <Plus className="w-4 h-4" /> Incluir
                    </button>
                  </form>

                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {teamList.length === 0 ? (
                      <p className="text-xs text-slate-450 text-center py-4 italic">Nenhum trabalhador registrado sob esta liberação técnica ainda.</p>
                    ) : (
                      teamList.map((name) => (
                        <div key={name} className="flex justify-between items-center p-2.5 border border-slate-105 rounded-lg bg-slate-50/50">
                          <div className="flex items-center gap-2 text-xs">
                            <Check className="w-4 h-4 text-emerald-600" />
                            <span className="font-semibold text-slate-800">{name}</span>
                            <span className="text-[10px] text-slate-400">(Apto - S-2240)</span>
                          </div>
                          <button 
                            type="button" 
                            onClick={() => removeTeamMember(name)}
                            className="text-red-600 hover:text-red-800 text-xs font-bold"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex gap-3 bg-slate-50 p-4 rounded-xl items-start text-xs text-slate-600">
                    <Info className="w-4 h-4 text-sky-600 mt-0.5 shrink-0" />
                    <p>
                      <strong>Requisito Legal NR-01:</strong> Ao autorizar este documento, você assegura que o PGR 
                      foi atualizado na última semana e que o LTCAT desta planta está em conformidade fiscal.
                    </p>
                  </div>
                </div>
              )}

              {/* Steps Button Controllers */}
              <div className="flex justify-between items-center border-t border-slate-100 pt-4 mt-6">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2 border border-slate-205 disabled:opacity-40 hover:bg-slate-50 font-semibold text-xs rounded-lg text-slate-700 transition"
                >
                  Voltar Passo
                </button>

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 transition"
                  >
                    Continuar <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinishApr}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 shadow-sm transition"
                  >
                    <FileSignature className="w-4 h-4" /> Emitir APR & Liberar Frente
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Historical APRs (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white border border-slate-100 rounded-xl shadow-xs p-6 space-y-4">
              <h3 className="text-md font-sans font-semibold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-1">
                <ClipboardList className="w-4 h-4 text-slate-600" />
                Histórico de APRs de Campo
              </h3>

              <div className="space-y-3 overflow-y-auto max-h-[480px]">
                {aprDocuments.length === 0 ? (
                  <div className="py-8 text-center text-slate-400 space-y-2">
                    <FileText className="w-8 h-8 mx-auto text-slate-350" />
                    <p className="text-xs">Nenhum plano APR gerado nesta semana.</p>
                  </div>
                ) : (
                  aprDocuments.map((doc) => (
                    <div key={doc.id} className="border border-slate-105 hover:border-slate-300 rounded-lg p-3.5 space-y-2 transition bg-white shadow-3xs">
                      <div className="flex justify-between items-start">
                        <div>
                          <strong className="text-slate-900 text-xs block truncate max-w-[180px] font-bold">{doc.title}</strong>
                          <span className="text-slate-450 text-[10px]">Supervisor: {doc.approvedBy.split("(")[0]}</span>
                        </div>
                        <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                          doc.riskLevel === "Baixo" ? "bg-emerald-50 text-emerald-750" : doc.riskLevel === "Médio" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-750"
                        }`}>
                          {doc.riskLevel}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-500 line-clamp-2">{doc.description}</p>
                      
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">{new Date(doc.createdAt).toLocaleDateString("pt-BR")}</span>
                        <button 
                          onClick={() => setViewingApr(doc)}
                          className="text-slate-800 font-bold hover:text-slate-950 underline flex items-center gap-1"
                        >
                          Ver Documento completo
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* APR DOCUMENT MODAL VIEW (FOR CLASSIC ARCHIVE) - hidden in print */}
      {viewingApr && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 print:hidden animate-fadeIn">
          <div className="bg-white border border-slate-300 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-2xl relative">
            <button 
              onClick={() => setViewingApr(null)}
              className="absolute right-4 top-4 p-1 rounded-lg text-slate-400 hover:text-slate-600 transition hover:scale-105"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Official Report Template representation */}
            <div className="border border-slate-800 bg-white p-6 md:p-8 rounded-xl space-y-6 text-slate-900 font-sans text-xs shadow-sm">
              
              <div className="flex justify-between items-center border-b-2 border-slate-800 pb-4">
                <div className="space-y-1">
                  <h2 className="text-base font-bold font-mono tracking-tight text-slate-900">SafeOps AI Auditoria de SST</h2>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">ANÁLISE PRELIMINAR DE RISCO (APR)</span>
                </div>
                <div className="text-right leading-none space-y-1">
                  <span className="block text-lg font-bold font-mono text-slate-800">#{viewingApr.id.split("-")[1] || "928"}</span>
                  <span className="text-[9px] text-slate-400 block font-mono">Emissão: {new Date(viewingApr.createdAt).toLocaleDateString("pt-BR")}</span>
                </div>
              </div>

              {/* Scope block */}
              <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-3 h-max">
                <div>
                  <strong>Setor e Frente:</strong> {viewingApr.sector} <br />
                  <strong>SUPERVISOR LEGAL (NR-01):</strong> {viewingApr.approvedBy}
                </div>
                <div className="text-right">
                  <strong>RISCO GERAL ASSOCIADO:</strong> <br />
                  <span className={`inline-block font-mono text-xs font-bold px-2 py-0.5 mt-1 rounded uppercase ${
                    viewingApr.riskLevel === "Baixo" ? "bg-emerald-100 text-emerald-800" : viewingApr.riskLevel === "Médio" ? "bg-amber-100 text-amber-800" : "bg-red-105 text-red-800"
                  }`}>
                    {viewingApr.riskLevel} RISCO
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-850 text-[10px] uppercase tracking-wider">Atividade Técnica Executada</h4>
                <p className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-slate-700 leading-relaxed text-xs font-serif">
                  {viewingApr.description}
                </p>
              </div>

              {/* Main Matrix Breakdown: hazards x measures */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-b border-slate-150 py-4">
                <div className="space-y-2.5">
                  <h4 className="font-bold text-slate-800 text-[10px] uppercase tracking-wider flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-orange-500" /> Perigos Identificados
                  </h4>
                  <ul className="space-y-2 pl-1.5 text-xs text-slate-702">
                    {viewingApr.hazards.map((haz, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-orange-500 font-bold shrink-0">[!]</span>
                        <span className="text-slate-800">{haz}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5 border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-4">
                  <h4 className="font-bold text-slate-800 text-[10px] uppercase tracking-wider flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-600" /> Medidas de Controle Obrigatórias
                  </h4>
                  <ul className="space-y-2 pl-1.5 text-xs text-slate-702">
                    {viewingApr.measures.map((meas, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-emerald-600 font-bold shrink-0">✓</span>
                        <span className="text-slate-800">{meas}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Authorized staff signature boxes */}
              <div className="space-y-3">
                <h4 className="font-bold text-slate-800 text-[10px] uppercase tracking-wider">Equipe Autorizada Liberada em Campo</h4>
                <div className="grid grid-cols-3 gap-2 text-[9px]">
                  {viewingApr.team.map((workerName, idx) => (
                    <div key={idx} className="p-2 border border-slate-200 rounded text-center space-y-1 bg-white">
                      <div className="font-bold font-mono text-emerald-600 text-[7px] tracking-wide uppercase flex items-center justify-center gap-0.5"><Lock className="w-2 h-2" /> RECONHECIDO</div>
                      <p className="font-semibold text-slate-900 leading-tight truncate">{workerName}</p>
                      <span className="text-[9px] text-slate-400 block font-mono">eSocial Ativo</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Document footer certificate tag */}
              <div className="text-center font-mono text-[8px] text-slate-400 border-t border-slate-100 pt-4">
                Autenticado na Blockchain Legal OSH com Hash: S2240PT-{viewingApr.id.toUpperCase()}-VERIFIED55
                <p className="mt-1">Vias arquivadas em conformidade com as exigências de fiscalização do MTE da República Federativa do Brasil.</p>
              </div>

            </div>

            {/* Modal Controls */}
            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => {
                  window.print();
                }}
                className="px-4 py-2.5 bg-slate-950 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 hover:bg-slate-800 transition shadow-xs"
              >
                <Printer className="w-4 h-4" />
                Imprimir APR
              </button>
              <button 
                onClick={() => setViewingApr(null)}
                className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 font-bold text-xs rounded-xl text-slate-700 transition"
              >
                Fechar Painel
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
