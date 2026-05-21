import React, { useState } from "react";
import { 
  Building2, 
  ShieldAlert, 
  Users, 
  CheckCircle2, 
  DollarSign, 
  AlertOctagon, 
  ArrowRight, 
  Activity, 
  FileCheck, 
  Plus, 
  X, 
  Info,
  Clock,
  ClipboardCheck
} from "lucide-react";
import { SafetyAlert, SafetyDeviation, Employee } from "../types";

interface DashboardProps {
  employees: Employee[];
  alerts: SafetyAlert[];
  deviations: SafetyDeviation[];
  onAddDeviation: (deviation: Omit<SafetyDeviation, "id" | "reportedAt" | "status">) => void;
  onResolveDeviation: (id: string, action: string) => void;
  onNavigateToTab: (tab: string) => void;
}

export default function Dashboard({
  employees,
  alerts,
  deviations,
  onAddDeviation,
  onResolveDeviation,
  onNavigateToTab
}: DashboardProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDev, setNewDev] = useState({
    sector: "Galpão Principal",
    description: "",
    reportedBy: "",
    riskLevel: "Médio" as SafetyDeviation["riskLevel"],
  });

  const [selectedAlert, setSelectedAlert] = useState<SafetyAlert | null>(null);

  // Compute stats
  const totalEmployees = employees.length;
  const activeAlerts = alerts.filter(a => !a.resolved);
  const totalCostRisk = activeAlerts.reduce((sum, item) => sum + (item.costImpact || 0), 0);
  
  const unresolvedDeviationsCount = deviations.filter(d => d.status !== "Resolvido").length;

  const validASOCount = employees.filter(e => e.asoStatus === "Válido").length;
  const asoComplianceRate = totalEmployees > 0 ? Math.round((validASOCount / totalEmployees) * 100) : 100;

  const handleCreateDeviation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDev.description || !newDev.reportedBy) return;
    onAddDeviation(newDev);
    setNewDev({
      sector: "Galpão Principal",
      description: "",
      reportedBy: "",
      riskLevel: "Médio",
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Upper Status Line */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 text-slate-100 p-3 rounded-xl px-5 shadow-sm text-xs md:text-sm font-sans">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
          <span className="font-semibold text-emerald-400">INTEGRAÇÃO eSOCIAL ATIVA</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-400">XMLs gerados atendem S-2240 v1.2</span>
        </div>
        <div className="flex items-center gap-3 text-slate-400">
          <Activity className="w-4 h-4 text-sky-400 animate-pulse" />
          <span>FAP Previsto: <strong className="text-slate-100 font-medium">1.02</strong> ({asoComplianceRate}% conformidade)</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-2">
          <h1 className="text-3xl font-sans font-medium tracking-tight text-slate-900">
            Painel Geral de Conformidade
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed font-sans">
            Acompanhe o status instantâneo das exigências das Normas Regulamentadoras (NRs) na sua empresa. 
            Identifique gargalos jurídicos, riscos financeiros ativos e aja antes da fiscalização.
          </p>
        </div>
        <div className="flex justify-end items-center gap-3">
          <button
            onClick={() => setShowAddModal(true)}
            id="btn-new-observation"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-950 text-white rounded-lg px-4 py-2.5 hover:bg-slate-800 transition duration-150 font-medium text-sm shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Registrar Desvio SST
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Compliance Rating Card */}
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-xs flex flex-col justify-between hover:border-slate-300 transition duration-150">
          <div className="flex justify-between items-start">
            <span className="text-xs font-sans font-medium text-slate-500 uppercase tracking-widest">Saúde Ocupacional</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-4xl font-sans font-semibold text-slate-900 tracking-tight">{asoComplianceRate}%</span>
            <h3 className="text-sm font-sans font-medium text-slate-800 mt-1">Conformidade ASOs</h3>
            <p className="text-xs text-slate-500 mt-2">
              {employees.filter(e => e.asoStatus === "Vencido").length} funcionários pendentes de reexame médico periódico.
            </p>
          </div>
        </div>

        {/* Training Card */}
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-xs flex flex-col justify-between hover:border-slate-300 transition duration-150">
          <div className="flex justify-between items-start">
            <span className="text-xs font-sans font-medium text-slate-500 uppercase tracking-widest">Treinamento Geral</span>
            <div className="p-2 bg-sky-50 text-sky-600 rounded-lg">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-4xl font-sans font-semibold text-slate-900 tracking-tight">88%</span>
            <h3 className="text-sm font-sans font-medium text-slate-800 mt-1">Capacitação S-2240</h3>
            <p className="text-xs text-slate-500 mt-2">
              {employees.length} colaboradores monitorados com registros válidos para eSocial.
            </p>
          </div>
        </div>

        {/* Financial Penalty Exposure */}
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-xs flex flex-col justify-between hover:border-slate-300 transition duration-150">
          <div className="flex justify-between items-start">
            <span className="text-xs font-sans font-medium text-slate-500 uppercase tracking-widest">Exposição a Multas</span>
            <div className="p-2 bg-red-50 text-red-600 rounded-lg">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-4xl font-sans font-semibold text-slate-900 tracking-tight">R$ {(totalCostRisk / 1000).toFixed(0)}k</span>
            <h3 className="text-sm font-sans font-medium text-slate-800 mt-1">Risco NR-28 Potencial</h3>
            <p className="text-xs text-slate-500 mt-2">
              Associado a {activeAlerts.length} não-conformidades de alto risco identificadas.
            </p>
          </div>
        </div>

        {/* Desvios SST Card */}
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-xs flex flex-col justify-between hover:border-slate-300 transition duration-150">
          <div className="flex justify-between items-start">
            <span className="text-xs font-sans font-medium text-slate-500 uppercase tracking-widest">Observações Ativas</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-4xl font-sans font-semibold text-slate-900 tracking-tight">{unresolvedDeviationsCount}</span>
            <h3 className="text-sm font-sans font-medium text-slate-800 mt-1">Desvios em Aberto</h3>
            <p className="text-xs text-slate-500 mt-2">
              Relatados pelas equipes de planta para resolução imediata.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Critical Safety Alerts and NR-28 financial analyzer */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-100 rounded-xl shadow-xs p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-sans font-semibold text-slate-900">Alertas Críticos e Riscos Fiscais</h2>
                <p className="text-xs text-slate-500">Estimativas e riscos regulatórios em conformidade com as tabelas do MTE</p>
              </div>
              <span className="px-2.5 py-1 text-xs font-medium bg-red-50 text-red-700 rounded-full flex items-center gap-1">
                <AlertOctagon className="w-3 h-3" /> {activeAlerts.length} Críticos
              </span>
            </div>

            <div className="space-y-3">
              {alerts.map((alert) => (
                <div 
                  key={alert.id}
                  onClick={() => setSelectedAlert(selectedAlert?.id === alert.id ? null : alert)}
                  className={`p-4 border rounded-xl transition duration-150 cursor-pointer ${
                    alert.resolved 
                      ? "bg-slate-50/50 border-slate-100 opacity-70" 
                      : alert.severity === "critical"
                        ? "bg-red-50/30 border-red-100 hover:border-red-300"
                        : "bg-amber-50/30 border-amber-100 hover:border-amber-300"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex gap-3">
                      <div className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${
                        alert.resolved 
                          ? "bg-slate-200 text-slate-500" 
                          : alert.severity === "critical" 
                            ? "bg-red-100 text-red-600" 
                            : "bg-amber-100 text-amber-600"
                      }`}>
                        <ShieldAlert className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-sans font-semibold text-slate-900 text-sm">{alert.title}</h4>
                          <span className="text-3s font-mono bg-slate-950 text-slate-100 px-1.5 rounded text-[10px]">
                            {alert.refNorm}
                          </span>
                          {alert.resolved && (
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-medium px-1.5 py-0.5 rounded-full">
                              Concluído
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{alert.description}</p>
                      </div>
                    </div>
                    {!alert.resolved && alert.costImpact && (
                      <div className="text-right shrink-0">
                        <span className="block text-sm font-sans font-semibold text-red-700">R$ {alert.costImpact.toLocaleString()}</span>
                        <span className="text-[10px] text-slate-400 font-mono">Multa MTE</span>
                      </div>
                    )}
                  </div>

                  {selectedAlert?.id === alert.id && !alert.resolved && (
                    <div className="mt-4 pt-3 border-t border-slate-200/50 text-xs text-slate-600 space-y-2 animate-fadeIn">
                      <p><strong>Ação recomendada imediata:</strong></p>
                      <ul className="list-disc pl-4 space-y-1">
                        {alert.refNorm === "NR-35" && (
                          <>
                            <li>Acesse a aba <strong>APR e PT</strong> e emita uma Análise de Risco.</li>
                            <li>Acesse a aba <strong>Treinamento e DDS</strong> e aplique a capacitação periódica aos operários da tarefa.</li>
                          </>
                        )}
                        {alert.refNorm === "NR-06" && (
                          <>
                            <li>Acesse a aba <strong>EPI Digital</strong> e realize a entrega formal com aceite digital ou assinatura.</li>
                            <li>Valide o C.A. do estoque para garantir que não venceu.</li>
                          </>
                        )}
                        {alert.refNorm === "NR-10" && (
                          <>
                            <li>Bloqueie o disjuntor da área com tag LOTO.</li>
                            <li>Exija certificado ou atualização NR-10 do eletricista responsável.</li>
                          </>
                        )}
                      </ul>
                      <div className="flex justify-end gap-3 mt-3">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            if (alert.refNorm === "NR-06") onNavigateToTab("epi");
                            else if (alert.refNorm === "NR-35") onNavigateToTab("apr");
                            else onNavigateToTab("normas");
                          }}
                          className="px-2.5 py-1 bg-slate-950 text-white rounded text-[11px] hover:bg-slate-800"
                        >
                          Ir para Ação Corretiva
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Deviations Panel */}
          <div className="bg-white border border-slate-100 rounded-xl shadow-xs p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-sans font-semibold text-slate-900">Desvios de Segurança Ativos (Chão de Fábrica)</h2>
                <p className="text-xs text-slate-500">Mapeamento dinâmico de desvios operacionais anotados nas vistorias internas</p>
              </div>
              <span className="text-xs text-slate-400 font-sans">
                {deviations.length} desvios totais
              </span>
            </div>

            <div className="space-y-3">
              {deviations.map((dev) => (
                <div key={dev.id} className="border border-slate-100 rounded-xl p-4 hover:bg-slate-50/40 transition duration-150">
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="h-2 w-2 rounded-full bg-slate-800" style={{
                          backgroundColor: 
                            dev.riskLevel === "Crítico" ? "#ef4444" : 
                            dev.riskLevel === "Alto" ? "#f97316" : 
                            dev.riskLevel === "Médio" ? "#f59e0b" : "#3b82f6"
                        }} />
                        <span className="text-xs font-semibold text-slate-900 font-mono uppercase">{dev.sector}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          dev.status === "Resolvido" 
                            ? "bg-emerald-100 text-emerald-800" 
                            : dev.status === "Em Análise" 
                              ? "bg-cyan-100 text-cyan-800" 
                              : "bg-amber-100 text-amber-800"
                        }`}>
                          {dev.status}
                        </span>
                        <span className="text-3s font-sans text-slate-400">
                          - {new Date(dev.reportedAt).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                      <p className="text-sm font-sans text-slate-700 mt-2 font-medium">{dev.description}</p>
                    </div>
                    {dev.status !== "Resolvido" && (
                      <button 
                        onClick={() => {
                          const action = prompt("Digite a ação corretiva tomada para sanar este desvios:", "EPI substituído / Área sinalizada e isolada.");
                          if (action) {
                            onResolveDeviation(dev.id, action);
                          }
                        }}
                        className="text-xs px-2.5 py-1 border border-slate-200 hover:bg-slate-950 hover:text-white rounded transition duration-150"
                      >
                        Resolver Desvio
                      </button>
                    )}
                  </div>

                  {dev.status === "Resolvido" && dev.actionTaken && (
                    <div className="mt-3 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100/50 text-xs text-slate-600">
                      <span className="font-semibold text-emerald-800">Ação Corretiva tomada:</span> {dev.actionTaken}
                    </div>
                  )}

                  <div className="mt-2.5 flex justify-between items-center text-[11px] text-slate-400">
                    <span>Reportado por: <strong>{dev.reportedBy}</strong></span>
                    <span className="font-mono text-slate-500 font-semibold">{dev.riskLevel} Risco</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Operations Overview & Actions */}
        <div className="space-y-6">
          {/* Quick Actions Router */}
          <div className="bg-white border border-slate-100 rounded-xl shadow-xs p-6 space-y-4">
            <h3 className="text-md font-semibold text-slate-800 border-b border-slate-50 pb-2">Central de Operações</h3>
            <div className="grid grid-cols-1 gap-2.5">
              <button 
                onClick={() => onNavigateToTab("epi")}
                className="group flex items-center justify-between p-3.5 border border-slate-100 rounded-xl hover:border-slate-800 hover:bg-slate-50/50 transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-950 text-white rounded-lg">
                    <FileCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800">C.A. & Entrega de EPI</h4>
                    <p className="text-[11px] text-slate-400">Valide Certificados de Aprovação</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-800 group-hover:translate-x-1 transition" />
              </button>

              <button 
                onClick={() => onNavigateToTab("checklists")}
                className="group flex items-center justify-between p-3.5 border border-slate-100 rounded-xl hover:border-slate-800 hover:bg-slate-50/50 transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-950 text-white rounded-lg">
                    <ClipboardCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800">Checklists & Modelos</h4>
                    <p className="text-[11px] text-slate-400">Formulários de segurança NRs</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-800 group-hover:translate-x-1 transition" />
              </button>

              <button 
                onClick={() => onNavigateToTab("apr")}
                className="group flex items-center justify-between p-3.5 border border-slate-100 rounded-xl hover:border-slate-800 hover:bg-slate-50/50 transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-950 text-white rounded-lg">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800">APR e PT Digitais</h4>
                    <p className="text-[11px] text-slate-400">Emita Análises de Riscos</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-800 group-hover:translate-x-1 transition" />
              </button>

              <button 
                onClick={() => onNavigateToTab("trainings")}
                className="group flex items-center justify-between p-3.5 border border-slate-100 rounded-xl hover:border-slate-800 hover:bg-slate-50/50 transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-950 text-white rounded-lg">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800">DDS & Quizzes SST</h4>
                    <p className="text-[11px] text-slate-400">Treinamentos e certificações</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-800 group-hover:translate-x-1 transition" />
              </button>
            </div>
          </div>

          {/* eSocial live synchronization queue */}
          <div className="bg-white border border-slate-100 rounded-xl shadow-xs p-6 space-y-4">
            <div className="flex items-center justify-between relative border-b border-slate-50 pb-2">
              <h3 className="text-md font-semibold text-slate-800">Monitor eSocial S-2240</h3>
              <span className="flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>

            <div className="space-y-3 font-mono text-[11px] text-slate-500 overflow-y-auto max-h-[220px] scrollbar-thin">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200/50 space-y-1">
                <div className="flex justify-between font-bold text-slate-800">
                  <span>XML EVENTO S-2240</span>
                  <span className="text-emerald-600">ENVIADO [ID: s2240_v12_041]</span>
                </div>
                <p className="text-slate-400 text-[10px]">Carga de ASO: José Pereira - CPF ***.042.***-**</p>
                <p className="text-slate-400 text-[10px]">C.A. Confirmado: 45210 - Aprovado</p>
                <div className="text-[9px] text-slate-450 border-t border-slate-200/70 pt-1 text-right">
                  Retorno Governo: Recibo 1.09452.21
                </div>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200/50 space-y-1 opacity-80">
                <div className="flex justify-between font-bold text-slate-850">
                  <span>XML EVENTO S-2240</span>
                  <span className="text-emerald-600">ENVIADO [ID: s2240_v12_040]</span>
                </div>
                <p className="text-slate-400 text-[10px]">Carga de EPI: Carlos Alberto - CPF ***.215.***-**</p>
                <p className="text-slate-400 text-[10px]">C.A. Confirmado: 28430 - Abafador de ouvido</p>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200/50 space-y-1 opacity-70">
                <div className="flex justify-between font-bold text-slate-850">
                  <span>XML EVENTO S-2240</span>
                  <span className="text-emerald-600 font-medium">ENVIADO [ID: s2240_v12_039]</span>
                </div>
                <p className="text-slate-400 text-[10px]">Carga de ASO Periódico: Ana Souza - Aprovado</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Deviation Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-md animate-scaleUp shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="font-sans font-semibold text-slate-900 text-lg">Registrar Novo Desvio SST</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleCreateDeviation} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Setor / Local</label>
                <select 
                  value={newDev.sector} 
                  onChange={(e) => setNewDev({ ...newDev, sector: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950"
                >
                  <option value="Galpão Principal / Usinagem">Galpão Principal / Usinagem</option>
                  <option value="Área de Soldagem">Área de Soldagem</option>
                  <option value="Setor de Logística / Docas">Setor de Logística / Docas</option>
                  <option value="Escritório / Administrativo">Escritório / Administrativo</option>
                  <option value="Instalações Externas / Manutenção">Instalações Externas / Manutenção</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Descrição Detalhada do Desvio</label>
                <textarea 
                  value={newDev.description}
                  onChange={(e) => setNewDev({...newDev, description: e.target.value})}
                  placeholder="Ex: Operário realizando esmerilhamento sem o uso do anteparo de faíscas e sem protetor facial adequado."
                  rows={3}
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Reportado Por</label>
                  <input 
                    type="text" 
                    value={newDev.reportedBy}
                    onChange={(e) => setNewDev({...newDev, reportedBy: e.target.value})}
                    placeholder="Nome do Técnico" 
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Grau de Risco</label>
                  <select 
                    value={newDev.riskLevel}
                    onChange={(e) => setNewDev({...newDev, riskLevel: e.target.value as SafetyDeviation["riskLevel"]})}
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950"
                  >
                    <option value="Baixo">Baixo</option>
                    <option value="Médio">Médio</option>
                    <option value="Alto">Alto</option>
                    <option value="Crítico">Crítico (Bloqueio)</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 pt-3 border-t border-slate-100 flex-row-reverse">
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-white font-medium text-sm rounded-lg"
                >
                  Confirmar Registro
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium text-sm rounded-lg"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
