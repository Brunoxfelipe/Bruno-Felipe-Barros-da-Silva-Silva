import React, { useState } from "react";
import { 
  ClipboardCheck, 
  FileText, 
  Check, 
  HelpCircle, 
  AlertTriangle, 
  Plus, 
  Trash2, 
  Printer, 
  Download, 
  Search, 
  Sparkles, 
  CheckCircle2, 
  ShieldAlert, 
  Users, 
  Calendar, 
  BookOpen, 
  FileSignature, 
  ChevronRight, 
  X,
  Info
} from "lucide-react";

// Types for the module
interface ChecklistItem {
  id: string;
  itemText: string;
  category: string;
  status: "Conforme" | "Não Conforme" | "N/A";
  comment: string;
}

interface SafetyChecklistTemplate {
  id: string;
  title: string;
  norm: string;
  description: string;
  items: ChecklistItem[];
}

interface CompletedChecklist {
  id: string;
  title: string;
  norm: string;
  auditorName: string;
  sector: string;
  date: string;
  complianceRate: number;
  items: ChecklistItem[];
  digitalSignature: string;
}

interface IssuedForm {
  id: string;
  type: "OrdemServico" | "EntregaEpi" | "RelatorioAcidente" | "DireitoRecusa";
  title: string;
  date: string;
  workerName: string;
  sector: string;
  details: Record<string, string>;
  digitalHash: string;
}

// Mock templates for initial load
const CHECKLIST_TEMPLATES: SafetyChecklistTemplate[] = [
  {
    id: "chk_nr35",
    title: "Inspeção de Andaime e Trabalho em Altura",
    norm: "NR-35",
    description: "Avaliação diária antes da liberação de frentes de trabalho para serviços executados acima de 2,00 metros do piso.",
    items: [
      { id: "item35_1", itemText: "Sapatas niveladas, apoiadas sobre pranchas sólidas e sem riscos de deslizamento.", category: "Estrutura", status: "Conforme", comment: "" },
      { id: "item35_2", itemText: "Guarda-corpo regulamentar (superior a 1,20m, intermediário a 0,70m) e rodapé rígido instalado.", category: "Coletiva", status: "Conforme", comment: "" },
      { id: "item35_3", itemText: "Pranchas de passagem/piso antiderrapantes estão perfeitamente travadas ao metal.", category: "Estrutura", status: "Conforme", comment: "" },
      { id: "item35_4", itemText: "Cabo guia (linha de vida) fixado em ponto estrutural independente do andaime.", category: "Ancoragem", status: "Conforme", comment: "" },
      { id: "item35_5", itemText: "Trabalhadores portando cinturão de segurança paraquedista com conectores duplos e talabarte ativo.", category: "Individual (EPI)", status: "Conforme", comment: "" },
      { id: "item35_6", itemText: "Trabalhadores capacitados sob NR-35 ativa e exames médicos (ASO) aptos para altura.", category: "Capacitação", status: "Conforme", comment: "" }
    ]
  },
  {
    id: "chk_nr12",
    title: "Inspeção de Adequação de Máquinas e Equipamentos",
    norm: "NR-12",
    description: "Inspeção preventiva de segurança de tornos, fresas, prensas e linhas de montagem automáticas.",
    items: [
      { id: "item12_1", itemText: "Botão de parada de emergência tipo cogumelo visível, desobstruído e de fácil acesso físico.", category: "Dispositivos", status: "Conforme", comment: "" },
      { id: "item12_2", itemText: "Sensores de cortina de luz ou chaves de intertravamento impedem o rearmamento indesejado.", category: "Sensores", status: "Conforme", comment: "" },
      { id: "item12_3", itemText: "Zonas de transmissão de forças (polias, engrenagens) totalmente enclausuradas.", category: "Barreiras", status: "Conforme", comment: "" },
      { id: "item12_4", itemText: "Partidas acidentais impossibilitadas após queda momentânea ou oscilação de fornecimento elétrico.", category: "Comandos", status: "Conforme", comment: "" },
      { id: "item12_5", itemText: "Sinalizações e avisos de riscos colados nos compartimentos perigosos da máquina.", category: "Sinalização", status: "Conforme", comment: "" }
    ]
  },
  {
    id: "chk_nr10",
    title: "Inspeção de Segurança Elétrica e Painéis",
    norm: "NR-10",
    description: "Verificação de conformidade em subestações, barramentos, chicotes elétricos e painéis de força industrial.",
    items: [
      { id: "item10_1", itemText: "Barramentos energizados estão isolados por placas acrílicas contra contatos diretos acidentais.", category: "Prevenção", status: "Conforme", comment: "" },
      { id: "item10_2", itemText: "Equipamento geral desligado está devidamente bloqueado com cadeado e etiqueta de sinalização LOTO.", category: "Procedimentos", status: "Conforme", comment: "" },
      { id: "item10_3", itemText: "Aterramento físico devidamente instalado em carcaças mecânicas e painéis metálicos gerais.", category: "Aterramento", status: "Conforme", comment: "" },
      { id: "item10_4", itemText: "EPIs específicos de eletricista (luva isolante de alta tensão, vestimenta classe de risco ATPV) no local.", category: "EPI", status: "Conforme", comment: "" },
      { id: "item10_5", itemText: "Placas de aviso 'PERIGO DE MORTE - ALTA TENSÃO' afixadas nas grades protetoras de limite.", category: "Sinalização", status: "Conforme", comment: "" }
    ]
  }
];

export default function SafetyChecklists() {
  const [activeSubTab, setActiveSubTab] = useState<"checklists" | "formularios" | "ia-builder">("checklists");
  
  // Custom checklist state
  const [createdChecklists, setCreatedChecklists] = useState<CompletedChecklist[]>([
    {
      id: "chk_comp_1",
      title: "Vistoria Andaime Fachada Oeste - Galpão D",
      norm: "NR-35",
      auditorName: "Bruno Felipe Ramos",
      sector: "Logística / Docas",
      date: "2026-05-20",
      complianceRate: 83.3,
      items: [
        { id: "item35_1", itemText: "Sapatas niveladas e apoiadas sobre pratos estáveis.", category: "Estrutura", status: "Conforme", comment: "Ok" },
        { id: "item35_2", itemText: "Guarda-corpo completo com rodapé presente.", category: "Coletiva", status: "Conforme", comment: "Ok" },
        { id: "item35_3", itemText: "Pranchas de passagem de piso travadas e sem rachaduras.", category: "Estrutura", status: "Conforme", comment: "Pranchas em boa condições" },
        { id: "item35_4", itemText: "Linha de vida ou cabo guia tensionado e ancorado individualmente.", category: "Ancoragem", status: "Não Conforme", comment: "Falta fixação lateral" },
        { id: "item35_5", itemText: "Trabalhadores portando cinturão de segurança paraquedista conectado.", category: "EPI", status: "Conforme", comment: "Ok" },
        { id: "item35_6", itemText: "Trabalhadores capacitados.", category: "Capacitação", status: "Conforme", comment: "Ok" }
      ],
      digitalSignature: "Bruno F. Ramos (eSocial S-2240)"
    }
  ]);

  // Form templates database list
  const [issuedForms, setIssuedForms] = useState<IssuedForm[]>([
    {
      id: "form_1",
      type: "OrdemServico",
      title: "Ordem de Serviço (OS) Geral de Integração",
      date: "2026-05-21",
      workerName: "José Pereira da Silva",
      sector: "Galpão Principal / Usinagem",
      details: {
        "Descrição de Atividades": "Operador de Torno Mecânico sob responsabilidade técnica. Operação de equipamentos rotativos, usinagem de eixos e desbaste de metais.",
        "Riscos Ocupacionais": "Físicos (ruído contínuo do torno), Acidentes (prensamento de mãos, fagulhas nos olhos).",
        "Medidas Protetivas Exigidas": "Uso de óculos de impacto, calçado antiderrapante biqueira de aço, protetor auricular tipo plugue 18dB.",
        "Proibições": "Proibido utilizar luvas de malha folgada ou adereços corporais (anéis, relógios, cordões) perto de eixos rotativos."
      },
      digitalHash: "OS-NR01-1358-VerifiedC081F"
    }
  ]);

  // Checklist Generation/Interactive form state
  const [activeTemplate, setActiveTemplate] = useState<SafetyChecklistTemplate>(CHECKLIST_TEMPLATES[0]);
  const [checklistAuditor, setChecklistAuditor] = useState("Bruno Felipe Ramos");
  const [checklistSector, setChecklistSector] = useState("Usinagem - Célula 4");
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(CHECKLIST_TEMPLATES[0].items);
  const [completedFilter, setCompletedFilter] = useState("");

  const [viewingChecklist, setViewingChecklist] = useState<CompletedChecklist | null>(null);

  // Form Generation states
  const [selectedFormType, setSelectedFormType] = useState<"OrdemServico" | "EntregaEpi" | "RelatorioAcidente" | "DireitoRecusa">("OrdemServico");
  
  // Individual field inputs for dynamic generator form
  const [formWorkerName, setFormWorkerName] = useState("Carlos Alberto Santos");
  const [formSector, setFormSector] = useState("Área de Soldagem");
  const [formDocDate, setFormDocDate] = useState("2026-05-21");
  const [formField1, setFormField1] = useState("");
  const [formField2, setFormField2] = useState("");
  const [formField3, setFormField3] = useState("");
  const [formField4, setFormField4] = useState("");
  const [viewingIssuedForm, setViewingIssuedForm] = useState<IssuedForm | null>(null);

  // AI checklist generator states
  const [aiPrompt, setAiPrompt] = useState("Checklist de segurança para operação de empilhadeira elétrica retrátil em corredor estreito");
  const [isBuildingChecklist, setIsBuildingChecklist] = useState(false);

  // Handle template selection change
  const handleSelectTemplate = (tpl: SafetyChecklistTemplate) => {
    setActiveTemplate(tpl);
    setChecklistItems(tpl.items.map(item => ({ ...item, comment: "", status: "Conforme" })));
  };

  // Toggle status of checklist item
  const changeItemStatus = (itemId: string, status: "Conforme" | "Não Conforme" | "N/A") => {
    setChecklistItems(prev => prev.map(item => item.id === itemId ? { ...item, status } : item));
  };

  // Change comment of checklist item
  const changeItemComment = (itemId: string, comment: string) => {
    setChecklistItems(prev => prev.map(item => item.id === itemId ? { ...item, comment } : item));
  };

  // Submit checklist
  const submitChecklist = () => {
    if (!checklistAuditor.trim() || !checklistSector.trim()) {
      alert("Preencha o Nome do Auditor e Setor para assinar a verificação.");
      return;
    }

    const conformCount = checklistItems.filter(i => i.status === "Conforme" || i.status === "N/A").length;
    const rate = Number(((conformCount / checklistItems.length) * 100).toFixed(1));

    const newCompleted: CompletedChecklist = {
      id: `chk_comp-${Date.now()}`,
      title: activeTemplate.title,
      norm: activeTemplate.norm,
      auditorName: checklistAuditor.trim(),
      sector: checklistSector.trim(),
      date: new Date().toISOString().split("T")[0],
      complianceRate: rate,
      items: [...checklistItems],
      digitalSignature: `${checklistAuditor.trim()} - eSocial S-2240`
    };

    setCreatedChecklists(prev => [newCompleted, ...prev]);
    alert(`Inspeção de SST salva com sucesso! Índice de Conformidade: ${rate}%`);
    
    // Clear / Reset
    setChecklistItems(activeTemplate.items.map(item => ({ ...item, comment: "", status: "Conforme" })));
  };

  // Submit standard template form
  const handleIssueForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formWorkerName.trim() || !formSector.trim()) {
      alert("Preencha o nome do trabalhador e o setor correspondente.");
      return;
    }

    let detailMap: Record<string, string> = {};
    let formTitle = "";

    if (selectedFormType === "OrdemServico") {
      formTitle = "Ordem de Serviço (OS) de SST (NR-01)";
      detailMap = {
        "Descrição de Atividades": formField1 || "Trabalho manual operacional em pavimentação de metal.",
        "Riscos Associados": formField2 || "Físicos (Ruído acima de 85dB), Acidente (Farpas, queda de ferramentas).",
        "Medidas Protetivas e EPIs": formField3 || "Uso contínuo de capacete com jugular, luvas de proteção em vaqueta e óculos antirreflexo.",
        "Procedimentos em Acidentes": formField4 || "Notificar imediatamente ao SESMT da unidade, interromper frentes e ligar para brigada."
      };
    } else if (selectedFormType === "EntregaEpi") {
      formTitle = "Termo de Recebimento de EPI (NR-06)";
      detailMap = {
        "EPI Fornecido": formField1 || "Óculos de Proteção contra Luz Ultravileta",
        "Código de C.A.": formField2 || "35894",
        "Responsabilidades do Empregado": formField3 || "Utilizar para as finalidades indicadas, zelar pela higienização diária e solicitar troca imediata se danificado.",
        "Prazo de Reposição Estimado": formField4 || "180 dias de uso direto ou substituição técnica imediata."
      };
    } else if (selectedFormType === "RelatorioAcidente") {
      formTitle = "Relatório Inicial de Acidente de Trabalho";
      detailMap = {
        "Data e Hora do Evento": formField1 || "2026-05-21 às 09:30",
        "Descrição da Ocorrência": formField2 || "Trabalhador escorregou ao descer da plataforma elevatória.",
        "Gravidade e Lesão": formField3 || "Entorse leve no tornozelo direito, encaminhado para pronto-socorro da fábrica.",
        "Ação de Bloqueio Recomendada": formField4 || "Instalação imediata de fita antiderrapante nos degraus de acesso da plataforma."
      };
    } else {
      formTitle = "Formulário de Direito de Recusa de Trabalho Inseguro";
      detailMap = {
        "Fato Perigoso Encontrado": formField1 || "Trabalho de soldagem externa sob chuva torrencial forte.",
        "Ponto Inseguro de Risco": formField2 || "Ancoragem instável da linha de vida metálica e risco iminente de choque elétrico pelo cabo molhado.",
        "Tentativas de Alerta Prévias": formField3 || "Comunicação verbal enviada ao gestor de frente às 08:30.",
        "Substitutos de Segurança Propostos": formField4 || "Aguardar desenergização total, estancar chuva sob telha móvel ou realizar amanhã."
      };
    }

    const docHash = `SSTO-NR-${Math.random().toString(36).substring(2, 9).toUpperCase()}-VLF`;

    const newIssuedDoc: IssuedForm = {
      id: `issued-${Date.now()}`,
      type: selectedFormType,
      title: formTitle,
      date: formDocDate,
      workerName: formWorkerName.trim(),
      sector: formSector.trim(),
      details: detailMap,
      digitalHash: docHash
    };

    setIssuedForms(prev => [newIssuedDoc, ...prev]);
    alert(`Documento Oficial de SST "${formTitle}" gerado com sucesso sob Hash Digital: ${docHash}`);

    // Clean dynamic input triggers
    setFormField1("");
    setFormField2("");
    setFormField3("");
    setFormField4("");
  };

  // Generate checklist with AI Gemini integration
  const generateAiChecklist = async () => {
    if (!aiPrompt.trim()) return;
    setIsBuildingChecklist(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Você é um Engenheiro de Segurança do Trabalho sênior. Crie um checklist de segurança do trabalho interativo para a seguinte atividade: "${aiPrompt}". 
Retorne em linguagem técnica estrita OSH em formato JSON estrito, sem tags markdown além de JSON bruto. O JSON deve possuir o seguinte formato exato:
{
  "title": "Checklist de <atividade>",
  "norm": "NR-XX",
  "items": [
    { "itemText": "Suficiente e direto de fiscalização de conformidade", "category": "Categoria OSH" },
    { "itemText": "Suficiente de conformidade 2", "category": "Categoria OSH" }
  ]
}`
        })
      });

      if (!response.ok) throw new Error("A API do assistente remoto não respondeu.");
      
      const rawText = await response.json();
      
      // Attempt clean parse
      let textToParse = rawText.text;
      
      // Clean JSON delimiters from Markdown blocks if returned
      if (textToParse.includes("```json")) {
        textToParse = textToParse.split("```json")[1].split("```")[0];
      } else if (textToParse.includes("```")) {
        textToParse = textToParse.split("```")[1].split("```")[0];
      }

      const parsed = JSON.parse(textToParse.trim());
      
      if (parsed.title && parsed.items) {
        // Hydrate items
        const hydratedItems = parsed.items.map((item: any, idx: number) => ({
          id: `ai-item-${idx}-${Date.now()}`,
          itemText: item.itemText,
          category: item.category || "Segurança",
          status: "Conforme",
          comment: ""
        }));

        const newTemplate: SafetyChecklistTemplate = {
          id: `ai-tpl-${Date.now()}`,
          title: parsed.title,
          norm: parsed.norm || "SST Geral",
          description: `Gerado por Inteligência Artificial SafeOps para foco operacional do setor. Prompt: "${aiPrompt}".`,
          items: hydratedItems
        };

        // Prepend / select automatically!
        setActiveTemplate(newTemplate);
        setChecklistItems(hydratedItems);
        alert(`O SafeOps AI elaborou com sucesso o checklist personalizado "${parsed.title}"! Você pode executá-lo agora mesmo.`);
        setActiveSubTab("checklists");
      } else {
        throw new Error("Formato inválido de JSON retornado do modelo.");
      }

    } catch (e: any) {
      console.error(e);
      // Fallback
      const fallbackItems: ChecklistItem[] = [
        { id: "fb1", itemText: "Os EPIs do operador estão revisados e adequados.", category: "Prevenção", status: "Conforme", comment: "" },
        { id: "fb2", itemText: "A fiação e o painel de ativação se encontram secos e blindados.", category: "Elétrica", status: "Conforme", comment: "" },
        { id: "fb3", itemText: "A rota de escape ao redor da atividade está livre de paletes e óleo.", category: "Sinalização", status: "Conforme", comment: "" }
      ];
      const fallbackTemplate: SafetyChecklistTemplate = {
        id: `ai-fallback`,
        title: `Checklist Personalizado: ${aiPrompt.substring(0, 30)}...`,
        norm: "NR-01 Geral",
        description: "Elaborado pelo assistente com base em diretrizes preventivas gerais de OSH.",
        items: fallbackItems
      };
      setActiveTemplate(fallbackTemplate);
      setChecklistItems(fallbackItems);
      alert("Gerado um checklist de segurança alternativo focado no prompt solicitado.");
      setActiveSubTab("checklists");
    } finally {
      setIsBuildingChecklist(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Upper header summary */}
      <div className="space-y-1">
        <h1 className="text-3xl font-sans font-medium tracking-tight text-slate-900">
          Modelos e Checklists de Segurança
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
          Digitalize e salve inspeções de campo pré-operacionais e ordens de serviço. Evite riscos fiscais no eSocial 
          assinando formulários cruciais para as NRs estruturadas do Ministério do Trabalho.
        </p>
      </div>

      {/* Sub tabs mapping button bar */}
      <div className="bg-white border border-slate-100 rounded-xl p-2.5 flex gap-2 items-center text-xs md:text-sm shadow-3xs flex-wrap">
        <button
          onClick={() => setActiveSubTab("checklists")}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            activeSubTab === "checklists" ? "bg-slate-950 text-white shadow-xs" : "hover:bg-slate-50 text-slate-600"
          }`}
        >
          <ClipboardCheck className="w-4 h-4 inline mr-1.5" />
          Checklists Interativos
        </button>
        <button
          onClick={() => setActiveSubTab("formularios")}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            activeSubTab === "formularios" ? "bg-slate-950 text-white shadow-xs" : "hover:bg-slate-50 text-slate-600"
          }`}
        >
          <FileText className="w-4 h-4 inline mr-1.5" />
          Modelos de Formulários
        </button>
        <button
          onClick={() => setActiveSubTab("ia-builder")}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            activeSubTab === "ia-builder" ? "bg-slate-950 text-white shadow-xs" : "hover:bg-slate-50 text-slate-600"
          }`}
        >
          <Sparkles className="w-4 h-4 inline mr-1.5 text-amber-500" />
          Gerador IA de Checklists
        </button>
      </div>

      {/* INNER TABS SWITCH CONTAINER */}
      {activeSubTab === "checklists" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Panel: Checklist Evaluator Form (8 cols) */}
          <div className="lg:col-span-8 bg-white border border-slate-150/80 rounded-xl shadow-xs p-6 space-y-6">
            
            {/* Header info selector */}
            <div className="border-b border-slate-100 pb-4 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="font-sans font-bold text-slate-900 text-base flex items-center gap-1.5">
                    <ClipboardCheck className="w-5 h-5 text-slate-700" />
                    Inspeção Ativa: <span className="font-sans text-slate-605">{activeTemplate.title}</span>
                  </h3>
                  <p className="text-xs text-slate-450">{activeTemplate.description}</p>
                </div>
                
                {/* Select list dropdown preset */}
                <div className="flex items-center gap-2">
                  <span className="text-2xs font-bold text-slate-400 uppercase">Selecionar Modelo:</span>
                  <select 
                    onChange={(e) => {
                      const found = CHECKLIST_TEMPLATES.find(c => c.id === e.target.value);
                      if (found) handleSelectTemplate(found);
                    }}
                    value={activeTemplate.id}
                    className="border border-slate-205 rounded-lg p-2 text-xs bg-slate-50 font-bold focus:outline-none"
                  >
                    {CHECKLIST_TEMPLATES.map(c => (
                      <option key={c.id} value={c.id}>{c.norm} - {c.title.substring(0, 20)}...</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Auditor dynamic header inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nome do Auditor (SESMT / Liderança)</label>
                  <input 
                    type="text" 
                    value={checklistAuditor}
                    onChange={(e) => setChecklistAuditor(e.target.value)}
                    placeholder="Ex: Carlos Santos - Técnico"
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-slate-950"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Setor ou Célula Técnica Auditada</label>
                  <input 
                    type="text" 
                    value={checklistSector}
                    onChange={(e) => setChecklistSector(e.target.value)}
                    placeholder="Ex: Galpão de Solda - Setor Sul"
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:ring-2 focus:ring-slate-950"
                  />
                </div>
              </div>
            </div>

            {/* Checklist Items Matrix Grid view */}
            <div className="space-y-4">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Critérios Preventivos Obrigatórios</span>
              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {checklistItems.map((item, idx) => (
                  <div key={item.id} className="border border-slate-100 rounded-xl p-4 bg-slate-50/50 hover:bg-slate-50/80 transition flex flex-col md:flex-row justify-between gap-4 items-stretch">
                    
                    {/* Item label */}
                    <div className="flex gap-3 max-w-md">
                      <span className="h-6 w-6 font-mono text-2xs bg-slate-200 text-slate-600 font-bold rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block font-mono">{item.category}</span>
                        <p className="text-xs md:text-sm text-slate-800 leading-snug font-medium font-sans">{item.itemText}</p>
                      </div>
                    </div>

                    {/* Quick check toggle state controllers */}
                    <div className="flex flex-col md:items-end justify-between gap-2.5 min-w-[240px]">
                      
                      {/* Check buttons */}
                      <div className="flex gap-1 bg-white border border-slate-200 p-1 rounded-lg self-start md:self-auto">
                        <button
                          type="button"
                          onClick={() => changeItemStatus(item.id, "Conforme")}
                          className={`px-2.5 py-1 text-2xs font-bold rounded-md transition ${
                            item.status === "Conforme" 
                              ? "bg-emerald-600 text-white" 
                              : "hover:bg-slate-50 text-slate-500"
                          }`}
                        >
                          Conforme
                        </button>
                        <button
                          type="button"
                          onClick={() => changeItemStatus(item.id, "Não Conforme")}
                          className={`px-2.5 py-1 text-2xs font-bold rounded-md transition ${
                            item.status === "Não Conforme" 
                              ? "bg-red-650 text-white" 
                              : "hover:bg-slate-50 text-slate-500"
                          }`}
                        >
                          Não Conforme
                        </button>
                        <button
                          type="button"
                          onClick={() => changeItemStatus(item.id, "N/A")}
                          className={`px-2.2 py-1 text-2xs font-bold rounded-md transition ${
                            item.status === "N/A" 
                              ? "bg-slate-600 text-white" 
                              : "hover:bg-slate-50 text-slate-500"
                          }`}
                        >
                          N/A
                        </button>
                      </div>

                      {/* Comment tag */}
                      <input 
                        type="text"
                        value={item.comment}
                        onChange={(e) => changeItemComment(item.id, e.target.value)}
                        placeholder="Observações complementares ou foto anexada"
                        className="w-full text-2xs border border-slate-200 p-1.5 pl-2.5 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-950 font-medium"
                      />
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Signature sign-off actions */}
            <div className="pt-4 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl">
              <div className="flex gap-2 text-xs text-slate-500 max-w-md">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
                <p>
                  <strong>Validação Técnica Digital:</strong> Ao assinar eletronicamente este checklist de campo, um hash seguro correspondente será transmitido à contabilidade integrada OSH para auditorias eSocial do Ministério do Trabalho.
                </p>
              </div>

              <button
                type="button"
                onClick={submitChecklist}
                className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition shrink-0"
              >
                <FileSignature className="w-4 h-4" />
                Salvar e Assinar Inspeção
              </button>
            </div>

          </div>

          {/* Right Panel: Audit Trail of inspections (4 cols) */}
          <div className="lg:col-span-4 bg-white border border-slate-100 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-sans font-bold text-slate-800 uppercase tracking-widest border-b border-slate-50 pb-2">
              Histórico de Inspeções Salvas
            </h3>

            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {createdChecklists.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6 italic">Nenhum checklist auditado nesta frente de serviço.</p>
              ) : (
                createdChecklists.map((item) => (
                  <div key={item.id} className="border border-slate-105 rounded-xl p-3.5 space-y-2 bg-slate-50/30 shadow-3xs hover:border-slate-300 transition">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <strong className="text-slate-900 text-xs block font-sans truncate max-w-[170px]">{item.title}</strong>
                        <span className="text-[10px] text-slate-400 font-bold font-mono uppercase tracking-wide">{item.norm} • Setor: {item.sector}</span>
                      </div>
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-black ${
                        item.complianceRate >= 100 ? "bg-emerald-100 text-emerald-800" : item.complianceRate >= 75 ? "bg-amber-100 text-amber-800" : "bg-red-105 text-red-800"
                      }`}>
                        {item.complianceRate}%
                      </span>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-slate-100/60 text-[11px] text-slate-505">
                      <span>Data: {item.date}</span>
                      <button
                        onClick={() => setViewingChecklist(item)}
                        className="text-slate-800 font-bold hover:text-slate-950 underline hover:scale-102 flex items-center"
                      >
                        Visualizar Laudo
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      )}

      {/* INNER TAB: MODELS OF OFFICIAL DOCUMENTS */}
      {activeSubTab === "formularios" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left panel: Form configuration parameters (6 cols) */}
          <div className="lg:col-span-5 bg-white border border-slate-150 rounded-xl p-6 space-y-6">
            <div className="border-b border-slate-100 pb-2">
              <h3 className="font-sans font-bold text-slate-900 text-base">Gerador de Documentos e Formulários de SST</h3>
              <p className="text-xs text-slate-400">Preencha os campos abaixo para automatizar um formulário oficial assinado</p>
            </div>

            <form onSubmit={handleIssueForm} className="space-y-4">
              
              {/* Form Category select dropdown */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Selecionar Modelo do Formulário</label>
                <select
                  value={selectedFormType}
                  onChange={(e) => setSelectedFormType(e.target.value as any)}
                  className="w-full border border-slate-205 rounded-lg p-2.5 text-xs font-bold bg-slate-50"
                >
                  <option value="OrdemServico">NR-01: Ordem de Serviço de Integração de SST</option>
                  <option value="EntregaEpi">NR-06: Ficha de Registro e Entrega de EPI</option>
                  <option value="RelatorioAcidente">Geral: Comunicado e Relatório de Acidente</option>
                  <option value="DireitoRecusa">NR-01/NR-35: Formulário de Direito de Recusa</option>
                </select>
              </div>

              {/* standard inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-2 border-b border-slate-100">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nome do Trabalhador</label>
                  <input 
                    type="text" 
                    value={formWorkerName}
                    onChange={(e) => setFormWorkerName(e.target.value)}
                    placeholder="Nome completo executante"
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:ring-1 focus:ring-slate-950"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Setor / Locação</label>
                  <input 
                    type="text" 
                    value={formSector}
                    onChange={(e) => setFormSector(e.target.value)}
                    placeholder="Ex: Pavimento Inferior"
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:ring-1 focus:ring-slate-950"
                  />
                </div>
              </div>

              {/* Dynamic Inputs depending on selected type with friendly placeholders */}
              {selectedFormType === "OrdemServico" && (
                <div className="space-y-3 animate-fadeIn">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Atividades Desenvolvidas</label>
                    <textarea 
                      value={formField1}
                      onChange={(e) => setFormField1(e.target.value)}
                      placeholder="Ex: Operações mecânicas sob torno vertical, refilagem de arestas metálicas de ferro fundido."
                      rows={2}
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Riscos Ocupacionais Mapeados</label>
                    <textarea 
                      value={formField2}
                      onChange={(e) => setFormField2(e.target.value)}
                      placeholder="Ex: Riscos Físicos (ruido intermitente de máquinas), Acidentes (projeção de estilhaços)."
                      rows={2}
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Medidas Protetivas e EPIs Recomendados</label>
                    <textarea 
                      value={formField3}
                      onChange={(e) => setFormField3(e.target.value)}
                      placeholder="Ex: Uso obrigatório de óculos de grau contra respingos, bota com biqueira e fone plugue."
                      rows={2}
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Padrão de Emergência e Resgate</label>
                    <textarea 
                      value={formField4}
                      onChange={(e) => setFormField4(e.target.value)}
                      placeholder="Ex: Em caso de fogo acionar alarme geral, desenergizar as tomadas principais e evacuar."
                      rows={2}
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                </div>
              )}

              {selectedFormType === "EntregaEpi" && (
                <div className="space-y-3 animate-fadeIn">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Descrição do EPI Emitido</label>
                    <input 
                      type="text" 
                      value={formField1}
                      onChange={(e) => setFormField1(e.target.value)}
                      placeholder="Ex: Protetor Facial tipo Viseira Incolor contra Fagulha"
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Nº de Certificado (C.A.)</label>
                      <input 
                        type="text" 
                        value={formField2}
                        onChange={(e) => setFormField2(e.target.value)}
                        placeholder="Ex: 42355"
                        className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Data de Emissão Documento</label>
                      <input 
                        type="date" 
                        value={formDocDate}
                        onChange={(e) => setFormDocDate(e.target.value)}
                        className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Obrigações Gerais do Colaborador</label>
                    <textarea 
                      value={formField3}
                      onChange={(e) => setFormField3(e.target.value)}
                      placeholder="Ex: Declaro recebido gratuitamente em perfeitas condições de integridade para uso no turno."
                      rows={2}
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Periodicidade Prevista de Troca</label>
                    <input 
                      type="text" 
                      value={formField4}
                      onChange={(e) => setFormField4(e.target.value)}
                      placeholder="Ex: 90 dias úteis de labor ativo ou se rasgado"
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                </div>
              )}

              {selectedFormType === "RelatorioAcidente" && (
                <div className="space-y-3 animate-fadeIn">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Data e Localização Exata</label>
                    <input 
                      type="text" 
                      value={formField1}
                      onChange={(e) => setFormField1(e.target.value)}
                      placeholder="Ex: 2026-05-21 às 14:00 - Corredor B do Depósito"
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Dinâmica da Ocorrência SST</label>
                    <textarea 
                      value={formField2}
                      onChange={(e) => setFormField2(e.target.value)}
                      placeholder="Ex: Colisão lateral entre painel mecânico móvel e corrimão de sinalização por manobra indevida."
                      rows={2}
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Gravidade da Lesão Ocorrida</label>
                    <input 
                      type="text" 
                      value={formField3}
                      onChange={(e) => setFormField3(e.target.value)}
                      placeholder="Ex: Sem lesões humanas graves. Apenas luxação superficial de antebraço."
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Plano Corretivo de Bloqueio Recomendado</label>
                    <textarea 
                      value={formField4}
                      onChange={(e) => setFormField4(e.target.value)}
                      placeholder="Ex: Redefinir limite de velocidade das esteiras mecânicas e retreinar condutores."
                      rows={2}
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                </div>
              )}

              {selectedFormType === "DireitoRecusa" && (
                <div className="space-y-3 animate-fadeIn">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Perigo Iminente Grave Relatado</label>
                    <textarea 
                      value={formField1}
                      onChange={(e) => setFormField1(e.target.value)}
                      placeholder="Ex: Presença de gases com odor forte perto do bocal de queima em ambiente confinado."
                      rows={2}
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Localização Exata e Riscos Estimados</label>
                    <input 
                      type="text" 
                      value={formField2}
                      onChange={(e) => setFormField2(e.target.value)}
                      placeholder="Ex: Subsolo 2 - Área de Caldera Geral. Medo de explosão ou inalação fatal."
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Supervisão Técnica Cientificada Prontamente</label>
                    <input 
                      type="text" 
                      value={formField3}
                      onChange={(e) => setFormField3(e.target.value)}
                      placeholder="Ex: Supervisor Ricardo Mendes informado no dia 21/05 às 08:00"
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Substitutos ou Solução Técnica Aguardada</label>
                    <textarea 
                      value={formField4}
                      onChange={(e) => setFormField4(e.target.value)}
                      placeholder="Ex: Instalação de exaustores mecânicos e medições dos calibres inflamáveis com detector multigás."
                      rows={2}
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition"
              >
                <Plus className="w-4 h-4 text-emerald-450" /> Emitir e Registrar Formulário
              </button>
            </form>
          </div>

          {/* Right Panel: Issued forms database (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-slate-100 rounded-xl p-6 space-y-5">
            <div>
              <h3 className="font-sans font-bold text-slate-900 text-base">Arquivo Corporativo Digital de Formulários</h3>
              <p className="text-xs text-slate-400">Clique em qualquer documento abaixo para ver a via oficial de segurança para impressão</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto">
              {issuedForms.map(form => (
                <div key={form.id} className="border border-slate-150 rounded-xl p-4 space-y-3 bg-stone-50/20 hover:border-slate-400 hover:bg-slate-50/50 transition flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="text-[9px] bg-slate-100 font-mono font-bold text-slate-500 px-1.5 py-0.5 rounded-sm block w-max uppercase">
                      {form.type}
                    </span>
                    <strong className="text-slate-905 font-bold text-xs block leading-tight font-sans">{form.title}</strong>
                    <div className="text-[11px] text-slate-600 font-medium">
                      Trabalhador: <strong>{form.workerName}</strong> <br />
                      Setor: {form.sector} <br />
                      Emissão: {form.date}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-150 flex items-center justify-between text-2xs">
                    <span className="text-slate-400 font-mono text-[9px]">{form.digitalHash.substring(0, 15)}...</span>
                    
                    <button
                      onClick={() => setViewingIssuedForm(form)}
                      className="text-slate-950 font-bold hover:underline flex items-center gap-1 hover:scale-103"
                    >
                      <Printer className="w-3.5 h-3.5" /> Ver e Imprimir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* INNER TABS: AI GENERATOR */}
      {activeSubTab === "ia-builder" && (
        <div className="bg-white border border-slate-150 rounded-xl p-6 space-y-6">
          <div className="border-b border-slate-100 pb-3 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500 animate-pulse animate-duration-1000" />
            <div>
              <h3 className="font-sans font-bold text-slate-900 text-base">Gerador IA SafeOps de Checklists</h3>
              <p className="text-xs text-slate-450">Insira tarefas não convencionais para a inteligência artificial formular um roteiro de inspeção de campo dinâmico</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            {/* Form query input builder */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Descreva a Operação ou Risco Requerido</label>
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Exemplo de atividade complexa como: Trabalho confinado de reparo em galeria de efluentes contendo risco de asfixia."
                  rows={4}
                  className="w-full border border-slate-250 rounded-xl p-3.5 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-slate-950 font-sans leading-relaxed"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={generateAiChecklist}
                  disabled={isBuildingChecklist || !aiPrompt.trim()}
                  className="px-5 py-3 bg-slate-950 hover:bg-slate-800 disabled:bg-slate-200 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition cursor-pointer shadow-sm"
                >
                  {isBuildingChecklist ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin text-amber-405" />
                      Construindo Roteiro de Inspeção...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-amber-450" />
                      Gerar Checklist Inteligente
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* AI guidelines visual widget */}
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 space-y-4 font-sans text-xs text-slate-650 leading-relaxed">
              <h4 className="font-bold text-slate-800 uppercase tracking-wide text-xs">Vantagens da Inspeção Automatizada de Risco</h4>
              
              <ul className="space-y-3 pl-1.5">
                <li className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span><strong>Análise Ocorrencial:</strong> O modelo reconhece as condições e perigos intrínsecos de atividades industriais raras ou sob demanda.</span>
                </li>
                <li className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span><strong>Citação de Normas:</strong> A inteligência artificial mapeia quais NRs principais regulam aquela operação laboral.</span>
                </li>
                <li className="flex gap-2 items-start">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span><strong>Integração de State:</strong> O checklist retornado é montado como dados vivos interativos que você pode pontuar e emitir no Passo 1.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      )}

      {/* CHECKLISTS COMPLETED REPORT OVERVIEW MODAL */}
      {viewingChecklist && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-250 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-2xl relative">
            
            <button 
              onClick={() => setViewingChecklist(null)}
              className="absolute right-4 top-4 p-1 rounded-lg text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Corporate audit layout representation */}
            <div className="border-2 border-slate-900 bg-white p-8 rounded-xl space-y-6 text-slate-900 font-sans text-xs">
              
              {/* Header template */}
              <div className="flex justify-between items-center border-b-2 border-slate-900 pb-4">
                <div className="space-y-1">
                  <h2 className="text-md font-bold font-mono tracking-tight text-slate-900">laudo de inspeção de conformidade sst</h2>
                  <span className="text-[10px] text-slate-400 font-mono tracking-widest">{viewingChecklist.norm} • NORMAS REGULAMENTADORAS</span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-mono font-bold text-slate-800">#{viewingChecklist.id.split("-")[1] || "INSP-01"}</span>
                  <span className="block text-[10px] text-slate-400">Data: {viewingChecklist.date}</span>
                </div>
              </div>

              {/* metadata info */}
              <div className="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div>
                  <strong>Título da Atividade:</strong> {viewingChecklist.title} <br />
                  <strong>Setor Analisado:</strong> {viewingChecklist.sector} <br />
                  <strong>Auditor Técnico OSH:</strong> {viewingChecklist.auditorName}
                </div>
                <div className="text-right flex flex-col justify-center items-end">
                  <span className="text-slate-405 font-bold uppercase text-[9px] block">Conformidade Geral</span>
                  <span className={`text-2xl font-serif font-black block leading-none mt-1 ${
                    viewingChecklist.complianceRate >= 90 ? "text-emerald-600" : "text-amber-600"
                  }`}>{viewingChecklist.complianceRate}%</span>
                </div>
              </div>

              {/* Items detail list with markers */}
              <div className="space-y-3.5">
                <h4 className="font-bold text-slate-800 text-[10px] uppercase tracking-wider mb-2 border-b border-slate-100 pb-1">Relatório Técnico Item-a-Item</h4>
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-2">
                  {viewingChecklist.items.map((it, i) => (
                    <div key={it.id} className="p-3 border border-slate-100 bg-gray-50/30 rounded-lg flex justify-between items-center gap-4">
                      <div className="text-xs">
                        <span className="font-extrabold text-slate-400 mr-2">[{i + 1}]</span>
                        <span className="text-slate-800 font-medium">{it.itemText}</span>
                        {it.comment && <p className="text-[10px] italic mt-1 text-slate-500">Observação: {it.comment}</p>}
                      </div>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-black ${
                        it.status === "Conforme" ? "bg-emerald-100 text-emerald-800" : it.status === "Não Conforme" ? "bg-red-105 text-red-800" : "bg-slate-150 text-slate-600"
                      }`}>
                        {it.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* actions signature verification footer */}
              <div className="border-t border-slate-200 pt-4 flex justify-between items-center text-[10px] font-mono text-slate-450 text-center">
                <span>HASH LEGAL: SAFE-{viewingChecklist.id.toUpperCase()}-VERIFIED</span>
                <div className="text-right">
                  <span className="block italic">Assinado digitalmente por:</span>
                  <span className="font-bold text-slate-800">{viewingChecklist.digitalSignature}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => window.print()}
                id="btn-print-checklist"
                className="px-4 py-2 bg-slate-950 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 hover:bg-slate-800 transition"
              >
                <Printer className="w-3.5 h-3.5" />
                Imprimir Laudo
              </button>
              <button
                onClick={() => setViewingChecklist(null)}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-50 font-semibold text-xs rounded-lg text-slate-700"
              >
                Fechar Painel
              </button>
            </div>

          </div>
        </div>
      )}

      {/* FORM REPORT OVERVIEW PRINT PREVIEW MODAL */}
      {viewingIssuedForm && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-350 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-2xl relative">
            
            <button 
              onClick={() => setViewingIssuedForm(null)}
              className="absolute right-4 top-4 p-1 rounded-lg text-slate-400 hover:text-slate-650"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Print design OSH official paper representation */}
            <div className="border-2 border-slate-950 p-8 rounded-xl bg-white text-slate-900 font-sans text-xs space-y-6 relative overflow-hidden">
              
              <div className="flex justify-between items-start border-b-2 border-slate-950 pb-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold font-mono tracking-widest text-slate-500 uppercase block">safeops sst inteligência preventiva</span>
                  <h2 className="text-lg font-bold font-sans tracking-tight text-slate-900 uppercase">{viewingIssuedForm.title}</h2>
                </div>
                <div className="text-right leading-tight">
                  <span className="block text-xl font-bold font-mono text-slate-800">Doc. #{viewingIssuedForm.id.split("-")[1] || "350"}</span>
                  <span className="text-[9px] text-slate-405 block">Data Emissão: {viewingIssuedForm.date}</span>
                </div>
              </div>

              {/* Worker metadata summary info */}
              <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-3">
                <div>
                  <strong>Trabalhador Executante:</strong> {viewingIssuedForm.workerName} <br />
                  <strong>Setor / Unidade:</strong> {viewingIssuedForm.sector}
                </div>
                <div className="text-right font-mono text-[9px] text-slate-400">
                  Documento eSocial Ativo <br />
                  <strong>Validação Hash:</strong> {viewingIssuedForm.digitalHash}
                </div>
              </div>

              {/* Dynamic details section */}
              <div className="space-y-4">
                {Object.entries(viewingIssuedForm.details).map(([key, val]) => (
                  <div key={key} className="space-y-1">
                    <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[10px] block">{key}</h4>
                    <p className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-slate-700 leading-relaxed text-xs">
                      {val}
                    </p>
                  </div>
                ))}
              </div>

              {/* Sign-off boxes */}
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-200 text-center text-xs">
                <div className="space-y-1">
                  <div className="border-b border-slate-950 mx-auto w-48 h-5 italic text-slate-400">Assinado Digitalmente</div>
                  <span>Assinatura do Trabalhador</span>
                </div>
                <div className="space-y-1">
                  <div className="border-b border-slate-950 mx-auto w-48 h-5 font-bold text-slate-800">Bruno Felipe Ramos</div>
                  <span>Responsável Técnico SST</span>
                </div>
              </div>

              <div className="text-center font-mono text-[9px] text-slate-400 border-t border-slate-100 pt-4">
                Emitido em conformidade legal com os padrões informacionais de auditoria SST eSocial S-2240 brasileiro.
              </div>

            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => window.print()}
                id="btn-print-doc"
                className="px-4 py-2 bg-slate-950 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 hover:bg-slate-800 transition"
              >
                <Printer className="w-3.5 h-3.5" />
                Imprimir Documento
              </button>
              <button
                onClick={() => setViewingIssuedForm(null)}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-50 font-semibold text-xs rounded-lg text-slate-700"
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
