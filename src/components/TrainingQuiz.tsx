import React, { useState } from "react";
import { 
  Users, 
  Award, 
  Check, 
  ShieldCheck, 
  Play, 
  HelpCircle, 
  RefreshCw, 
  FileText, 
  Award as IconAward,
  BookOpen, 
  ChevronRight, 
  Download,
  X,
  Sparkles
} from "lucide-react";
import { Course, QuizQuestion, Certificate } from "../types";

const COURSES: Course[] = [
  {
    id: "nr35",
    title: "Capacitação NR-35 Trabalho em Altura",
    norm: "NR-35",
    duration: "8 horas",
    questions: [
      {
        id: 1,
        question: "A partir de qual altura, medida do nível inferior, qualquer atividade é tipificada como trabalho em altura e exige conformidade com a NR-35?",
        options: ["1,50 metros", "2,00 metros", "2,50 metros", "3,00 metros"],
        answer: 1 // 2,00 metros
      },
      {
        id: 2,
        question: "Qual o principal tipo de cinto de segurança exigido pela NR-35 para ancoragem antiquedas?",
        options: ["Cinto abdominal simples", "Cinto de posicionamento", "Cinto de segurança tipo paraquedista", "Cinto tático de couro"],
        answer: 2 // Cinto de segurança tipo paraquedista
      },
      {
        id: 3,
        question: "Quem é o profissional responsável por liberar e assinar a Permissão de Trabalho (PT) e a Análise de Risco (APR) antes do início das atividades?",
        options: ["O próprio operário executor", "O Almoxarife", "O Supervisor de Trabalho em Altura ou Técnico SST habilitado", "O gerente financeiro do setor"],
        answer: 2 // O Supervisor...
      }
    ]
  },
  {
    id: "nr10",
    title: "Segurança Elétrica NR-10 Básico",
    norm: "NR-10",
    duration: "40 horas",
    questions: [
      {
        id: 1,
        question: "Qual o protocolo preliminar de maior segurança exigido na NR-10 antes de iniciar manutenção exposta em barramentos elétricos?",
        options: ["Usar luvas de borracha sem desligar nada", "Desenergização, impedimento de reoperação e etiquetagem (LOTO)", "Diminuir a temperatura da fiação", "Realizar a tarefa rapidamente em silêncio"],
        answer: 1 // Desenergização...
      },
      {
        id: 2,
        question: "O que o trabalhador precisa possuir para ser considerado 'autorizado' legalmente para serviços em instalações elétricas?",
        options: ["Qualquer curso de eletrônica básica", "Capacitação específica, habilitação na empresa e exames médicos válidos", "Apenas uma ferramenta isolada certificada", "Nenhum requisito legal restritivo"],
        answer: 1 // Capacitação...
      }
    ]
  },
  {
    id: "nr06",
    title: "Uso Correto de Equipamentos de Proteção Individual",
    norm: "NR-06",
    duration: "2 horas",
    questions: [
      {
        id: 1,
        question: "Quem é responsável legalmente pela higienização periódica e fornecimento gratuito de reposição dos EPIs?",
        options: ["O próprio operário beneficiário", "O sindicato da categoria", "O Empregador", "O fabricante do equipamento"],
        answer: 2 // O Empregador
      },
      {
        id: 2,
        question: "A entrega de qualquer EPI ao trabalhador só é válida juridicamente se o equipamento portar o quê?",
        options: ["Certificado de Aprovação (C.A.) ativo e válido do Ministério do Trabalho", "Uma etiqueta colorida", "Assinatura do almoxarife na embalagem", "Símbolo de importação genérico"],
        answer: 0 // Certificado de Aprovação...
      }
    ]
  }
];

export default function TrainingQuiz() {
  // Navigation lists
  const [selectedCourse, setSelectedCourse] = useState<Course>(COURSES[0]);
  
  // Quiz Active Engine states
  const [quizActive, setQuizActive] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [scoreCount, setScoreCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Certification Name Prompt
  const [studentName, setStudentName] = useState("");
  const [generatedCert, setGeneratedCert] = useState<Certificate | null>(null);

  // DDS simulation
  const [ddsTopic, setDDSTopic] = useState("A Ancoragem do Cinto em Andaime");
  const [ddsText, setDdsText] = useState(`O cinto de segurança do tipo paraquedista é nosso principal escudo contra quedas no trabalho em altura (NR-35). No entanto, um erro comum e perigoso é realizar a ancoragem diretamente na estrutura de madeira ou corrimão do próprio andaime que pode tombar.
  
**Melhores práticas recomendadas:**
- A ancoragem deve ser feita em ponto de fixação estrutural da edificação ou em linha de vida suspensa independente.
- Certifique-se de que o talabarte esteja conectado por mola dupla com trava de segurança perfeitamente funcional.
- Verifique se a folga da linha (zona livre de queda) é adequada e não há pregos expostos.`);
  const [isGeneratingDds, setIsGeneratingDds] = useState(false);

  // Generate DDS dynamic
  const handleGenerateIADds = async () => {
    setIsGeneratingDds(true);
    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: "Gere um briefing de DDS (Diálogo Diário de Segurança) extremamente curto e prático (máximo 150 palavras) para equipes de fábrica. Foque em sinalização de fiação elétrica e perigo de quedas rasas. Retorne com um título em negrito em português do Brasil e 3 sugestões de observação em formato de bullet points."
        })
      });

      if (!response.ok) throw new Error("API falhou");
      const data = await response.json();
      
      // Parse beautiful result
      if (data.text) {
        const textLines = data.text.split("\n");
        const titleLine = textLines.find((l: string) => l.includes("**") || l.startsWith("###")) || "**DDS do Dia: Segurança Preventiva Geral**";
        setDDSTopic(titleLine.replace(/\*\*|###/g, "").trim());
        setDdsText(data.text);
      }
    } catch (e) {
      setDDSTopic("Sinalização Contra Choques Rasos");
      setDdsText(`A sinalização rápida é dever de todos na fábrica. Fitas zebradas ou placas de advertência evitam que acidentes graves ocorram ao tocar cabos soltos.
- Nunca transite perto de fios expostos.
- Reporte riscos de inundação em cabines.
- Desligue máquinas após término do turno.`);
    } finally {
      setIsGeneratingDds(false);
    }
  };

  const handleStartQuiz = () => {
    setQuizActive(true);
    setCurrentIdx(0);
    setSelectedAns(null);
    setScoreCount(0);
    setQuizFinished(false);
    setGeneratedCert(null);
  };

  const handleNextQuestion = () => {
    if (selectedAns === null) return;

    const currentQuestion = selectedCourse.questions[currentIdx];
    if (selectedAns === currentQuestion.answer) {
      setScoreCount(prev => prev + 1);
    }

    if (currentIdx + 1 < selectedCourse.questions.length) {
      setCurrentIdx(currentIdx + 1);
      setSelectedAns(null);
    } else {
      setQuizActive(false);
      setQuizFinished(true);
    }
  };

  const generateCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;

    const totalQuestions = selectedCourse.questions.length;
    const isSuccess = scoreCount === totalQuestions;

    if (!isSuccess) {
      alert("Apenas qualificações com 100% de aproveitamento conferem emissão de certificado oficial. Reinicie o quiz para repassar os itens errados.");
      return;
    }

    const certCode = `CERT-${selectedCourse.norm}-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

    setGeneratedCert({
      id: `cert-${Date.now()}`,
      studentName: studentName.trim(),
      courseTitle: selectedCourse.title,
      date: new Date().toLocaleDateString("pt-BR"),
      certCode
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-sans font-medium tracking-tight text-slate-900">
          DDS Gamificado e Capacitação
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
          Fomente a cultura interna de segurança ativa. Publique o DDS do Dia gerado por inteligência artificial 
          e aplique micro-quizzes de conformidade aos trabalhadores, oferecendo certificados digitais de aproveitamento.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column: Daily Safety Talk and AI Generator (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-100 rounded-xl shadow-xs p-6 space-y-5">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] bg-sky-100 text-sky-850 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Briefing Diário
                </span>
                <h3 className="font-sans font-bold text-slate-900 text-md mt-1.5">Painel Geral de DDS</h3>
              </div>

              <button 
                onClick={handleGenerateIADds}
                disabled={isGeneratingDds}
                className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 disabled:bg-slate-200 text-white font-semibold text-2xs rounded-lg flex items-center gap-1.5 transition shrink-0"
              >
                {isGeneratingDds ? (
                  <RefreshCw className="w-3 animate-spin" />
                ) : (
                  <Sparkles className="w-3 h-3 text-sky-450" />
                )}
                <span>DDS IA</span>
              </button>
            </div>

            {/* Safety card content with scannable points */}
            <div className="space-y-4 rounded-xl border border-slate-100 bg-slate-50/50 p-4 font-sans leading-relaxed text-xs text-slate-600">
              <h4 className="font-bold text-slate-900 text-sm pb-1.5 border-b border-slate-200/50">{ddsTopic}</h4>
              <div className="space-y-2 whitespace-pre-wrap leading-normal prose prose-xs">
                {ddsText}
              </div>
            </div>

            <div className="text-[11px] text-slate-400 bg-teal-50/50 border border-teal-100 rounded-lg p-3 flex items-start gap-2 leading-snug">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Prática eSocial S-2240:</strong> Dedique 5 minutos antes da entrada física do turno para assinar este diálogo com a equipe de frente.
              </span>
            </div>
          </div>
        </div>

        {/* Right column: Gamified Quizzes (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-slate-100 rounded-xl shadow-xs p-6 space-y-6">
            
            {/* Standard layout states */}
            {!quizActive && !quizFinished && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="font-semibold text-slate-900 text-md">Treinamentos e Questionários Rápidos</h3>
                  <p className="text-xs text-slate-450 mt-1">Valide os conhecimentos das normas básicas antes de liberar trabalhos pesados</p>
                </div>

                <div className="space-y-3">
                  {COURSES.map((crs) => (
                    <div 
                      key={crs.id}
                      onClick={() => setSelectedCourse(crs)}
                      className={`p-4 border rounded-xl cursor-pointer transition flex items-center justify-between ${
                        selectedCourse.id === crs.id 
                          ? "border-slate-850 bg-slate-50/30 font-semibold" 
                          : "border-slate-100 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex gap-3.5 items-center">
                        <div className="p-2 bg-slate-105 text-slate-800 rounded-lg">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs md:text-sm font-bold text-slate-900">{crs.title}</h4>
                          <span className="text-[10px] text-slate-405 font-medium">{crs.norm} • Duração Recomendada: {crs.duration}</span>
                        </div>
                      </div>
                      
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCourse(crs);
                          handleStartQuiz();
                        }}
                        className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-white font-semibold text-xs rounded-lg flex items-center gap-1"
                      >
                        <Play className="w-3 h-3 text-emerald-450" /> Testar
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Active Quiz Question Render State */}
            {quizActive && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-2s font-mono bg-slate-950 text-slate-50 px-2 py-0.5 rounded uppercase">
                      Questão {currentIdx + 1} de {selectedCourse.questions.length}
                    </span>
                    <h3 className="font-bold text-slate-900 text-sm mt-2">{selectedCourse.title}</h3>
                  </div>
                  <button 
                    onClick={() => setQuizActive(false)}
                    className="text-slate-400 hover:text-slate-600 text-xs font-semibold"
                  >
                    Encerrar
                  </button>
                </div>

                {/* Question */}
                <div className="space-y-4">
                  <p className="font-semibold text-slate-900 leading-snug">{selectedCourse.questions[currentIdx].question}</p>
                  
                  <div className="grid grid-cols-1 gap-2.5">
                    {selectedCourse.questions[currentIdx].options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedAns(idx)}
                        className={`p-3.5 border rounded-xl text-left text-xs md:text-sm transition flex justify-between items-center ${
                          selectedAns === idx 
                            ? "border-slate-800 bg-slate-950 text-slate-50 font-medium" 
                            : "border-slate-200 hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <span>{opt}</span>
                        {selectedAns === idx && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-3 border-t border-slate-100">
                  <button 
                    onClick={handleNextQuestion}
                    disabled={selectedAns === null}
                    className="px-5 py-2.5 bg-slate-950 hover:bg-slate-800 disabled:bg-slate-100 text-white font-semibold text-xs rounded-lg flex items-center gap-1 hover:translate-x-0.5 transition"
                  >
                    <span>{currentIdx + 1 === selectedCourse.questions.length ? "Finalizar Quiz" : "Avançar Questão"}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Quiz Outcome and Certification Generator State */}
            {quizFinished && (
              <div className="space-y-6 animate-scaleUp text-center max-w-md mx-auto py-4">
                <div className="h-14 w-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 border border-emerald-100">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                
                <h3 className="font-sans font-bold text-slate-900 text-lg">Questionário SST Concluído!</h3>
                <p className="text-xs text-slate-500">
                  Você acertou <strong>{scoreCount} de {selectedCourse.questions.length}</strong> questões dadas.
                </p>

                {scoreCount === selectedCourse.questions.length ? (
                  <div className="space-y-4 pt-2">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs text-emerald-800 flex gap-2.5 items-start text-left">
                      <IconAward className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 animate-bounce" />
                      <div>
                        <strong>Aproveitamento Máximo (100%):</strong> Parabéns! O operador consolidou todos os requisitos de segurança. Preencha o nome abaixo para emitir o certificado digital.
                      </div>
                    </div>

                    <form onSubmit={generateCertificate} className="space-y-3 text-left">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Nome Completo do Aluno</label>
                        <input 
                          type="text" 
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="Ex: Carlos André de Oliveira"
                          className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-slate-950"
                          required
                        />
                      </div>
                      <button 
                        type="submit"
                        className="w-full py-2.5 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs rounded-lg text-center cursor-pointer transition"
                      >
                        Emitir Certificado Digital
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="space-y-4 pt-2">
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-xs text-red-800 text-left">
                      A aprovação legal no eSocial S-2240 exige 100% de acerto das premissas de perigo crítico. Revise as normas na biblioteca lateral e refaça o teste.
                    </div>
                    <button 
                      onClick={handleStartQuiz}
                      className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs rounded-lg inline-flex items-center gap-1 transition"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Tentar Novamente
                    </button>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-100 flex justify-center">
                  <button 
                    onClick={() => setQuizFinished(false)}
                    className="text-xs text-slate-500 font-bold hover:text-slate-900 underline"
                  >
                    Voltar aos Cursos
                  </button>
                </div>
              </div>
            )}

            {/* Full High-Fidelity Certificate Representation Modal */}
            {generatedCert && (
              <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
                <div className="bg-white border border-slate-300 rounded-2xl w-full max-w-2xl p-6 shadow-2xl space-y-5 relative">
                  
                  <button 
                    onClick={() => setGeneratedCert(null)}
                    className="absolute right-4 top-4 p-1 rounded-lg text-slate-400 hover:text-slate-650"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="border-[6px] border-double border-slate-900 bg-stone-50/20 p-8 rounded-xl space-y-6 text-slate-900 font-serif text-center relative overflow-hidden">
                    
                    {/* Visual Watermark */}
                    <div className="absolute inset-x-0 top-1/4 flex justify-center opacity-3 pointer-events-none">
                      <IconAward className="w-[300px] h-[300px] text-slate-700/5 rotate-12" />
                    </div>

                    <div className="space-y-1.5 font-sans">
                      <span className="text-[10px] tracking-widest uppercase font-black text-slate-500">SafeOps AI Escola Preventiva homologada MTE</span>
                      <h2 className="text-xl font-bold font-sans">CERTIFICADO DE CAPACITAÇÃO PROFISSIONAL</h2>
                    </div>

                    <p className="text-xs italic leading-relaxed text-slate-750 font-serif">
                      Certificamos para os devidos fins legais que o trabalhador abaixo qualificado participou e concluiu com 100% 
                      de aproveitamento nos testes regulatórios o treinamento de capacitação preventiva de:
                    </p>

                    <div className="space-y-1 py-1">
                      <h3 className="text-xl font-bold tracking-tight font-sans text-slate-900">{generatedCert.courseTitle}</h3>
                      <span className="text-[10px] font-mono uppercase bg-slate-100 px-2 py-0.5 rounded text-slate-500">Vias em conformidade técnica</span>
                    </div>

                    <p className="text-xs font-serif italic">Outorgado com distinção técnica a:</p>
                    
                    <h4 className="text-xl font-extrabold uppercase tracking-wide font-sans underline border-slate-300 mt-1 pb-1">{generatedCert.studentName}</h4>

                    <div className="grid grid-cols-2 gap-4 border-t border-slate-300 pt-5 text-left font-sans text-[10px]">
                      <div>
                        <strong>Código Validador:</strong> <br />
                        <span className="font-mono text-slate-500">{generatedCert.certCode}</span> <br />
                        <strong>Data de Registro:</strong> {generatedCert.date}
                      </div>
                      <div className="text-right space-y-1">
                        <div className="h-6 w-32 border-b border-slate-900 mx-auto mr-0 font-serif italic text-xs">SafeOps AI Auditor</div>
                        <span>Assinatura Digital Responsável (S-2240)</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 justify-end">
                    <button 
                      onClick={() => window.print()}
                      id="btn-print-certificate"
                      className="px-4 py-2 bg-slate-950 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 hover:bg-slate-800 transition shadow-sm"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Imprimir Certificado
                    </button>
                    <button 
                      onClick={() => setGeneratedCert(null)}
                      className="px-4 py-2 border border-slate-200 hover:bg-slate-100 font-semibold text-xs text-slate-700 rounded-lg"
                    >
                      Fechar
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
