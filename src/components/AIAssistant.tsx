import React, { useState, useRef, useEffect } from "react";
import { 
  ShieldAlert, 
  Send, 
  Bot, 
  User, 
  HelpCircle, 
  Download, 
  BookOpen, 
  Sparkles, 
  AlertCircle, 
  BookMarked,
  ArrowRight,
  Minus
} from "lucide-react";

interface NRSummary {
  id: string;
  name: string;
  title: string;
  scope: string;
  keyPoints: string[];
  sampleQuestions: string[];
}

const NR_LIBRARY: NRSummary[] = [
  {
    id: "nr01",
    name: "NR-01",
    title: "Disposições Gerais e PGR",
    scope: "Trata dos requisitos gerais e do Gerenciamento de Riscos Ocupacionais (PGR), estabelecendo diretrizes de prevenção fundamentais.",
    keyPoints: [
      "Obrigatório o PGR (Programa de Gerenciamento de Riscos) para empresas físicas.",
      "Identificação contínua de perigos e controle de eficácia das medidas.",
      "Obrigações do empregador em propiciar treinamento e fiscalização."
    ],
    sampleQuestions: [
      "Quais empresas estão dispensadas do PGR conforme a NR-01?",
      "Qual o prazo de revisão dos riscos previstos no PGR?"
    ]
  },
  {
    id: "nr06",
    name: "NR-06",
    title: "Manejo e Entrega de EPI",
    scope: "Normatiza a aquisição, fornecimento gratuito e conservação de Equipamentos de Proteção Individual pelo empregador.",
    keyPoints: [
      "EPI só pode ser fornecido se tiver Certificado de Aprovação (C.A.) ativo.",
      "Obrigatoriedade de registro escrito ou digital de entrega ao funcionário (S-2240).",
      "Substituição imediata em caso de integridade física danificada."
    ],
    sampleQuestions: [
      "O empregador pode reter salário para cobrança de EPI perdido?",
      "Como justificar a higienização de EPI perante o eSocial?"
    ]
  },
  {
    id: "nr10",
    name: "NR-10",
    title: "Instalações e Serviços em Eletricidade",
    scope: "Requisitos de segurança e medidas de controle em todas as fases de geração, transmissão e consumo elétrico.",
    keyPoints: [
      "Treinamento básico de 40h obrigatório para qualquer operação elétrica.",
      "Obrigação de isolamento absoluto das fontes de tensão (tag LOTO).",
      "Barreiras físicas duráveis contra arcos elétricos e chamas."
    ],
    sampleQuestions: [
      "Qual a distância mínima de segurança para rede de 13.8kV?",
      "Trabalhos sob chuva em baixa tensão violam a NR-10?"
    ]
  },
  {
    id: "nr12",
    name: "NR-12",
    title: "Máquinas e Equipamentos",
    scope: "Regulamenta segurança no arranjo físico, sinalização e dispositivos de proteção mecânica/partida de prensas e tornos.",
    keyPoints: [
      "Instalação obrigatória de cortinas de luz e botões de emergência biomateriais.",
      "Impedir reinicialização automática não pretendida após queda de energia.",
      "Uso de inventário técnico atualizado com planta de riscos."
    ],
    sampleQuestions: [
      "O que caracteriza um sistema de intertravamento categoria 4 na NR-12?",
      "Como adequar prensas excêntricas antigas à segurança da norma?"
    ]
  },
  {
    id: "nr18",
    name: "NR-18",
    title: "Segurança na Construção Civil",
    scope: "Condições e meio ambiente de trabalho específicos para canteiros de obras de edificações e demolições.",
    keyPoints: [
      "Obrigatoriedade de tapumes laterais estáveis e linhas de vida fixas.",
      "Guarda-corpo superior de 1,20m e intermediário de 0,70m na plataforma.",
      "Capacitação para montadores de andaimes e gruas."
    ],
    sampleQuestions: [
      "Qual a especificação oficial de guarda-corpo na NR-18?",
      "Andaimes suspensos requerem ART emitida por engenheiro?"
    ]
  },
  {
    id: "nr35",
    name: "NR-35",
    title: "Segurança no Trabalho em Altura",
    scope: "Regulamentação das exigências e medidas de resgate para qualquer tarefa desempenhada acima de 2 metros do piso.",
    keyPoints: [
      "Qualquer tarefa a mais de 2,00m de altura requer liberação oficial e APR.",
      "Cinto de segurança tipo paraquedista ancorado sempre em ponto homologado.",
      "Exame médico atualizado voltado especificamente para aptidão física de trabalho em altura."
    ],
    sampleQuestions: [
      "Qual a altura mínima que caracteriza trabalho em altura pela NR-35?",
      "Qual o prazo de validade recomendado da Análise de Risco (APR)?"
    ]
  }
];

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: "Olá! Sou o **SafeOps AI**, seu consultor sênior de SST. \n\nEstou treinado nas Normas Regulamentadoras (NRs) do Ministério do Trabalho brasileiro e posso te auxiliar a sanar dúvidas operacionais, estimar impactos da NR-28 e planejar medidas preventivas.\n\nSelecione um dos tópicos na biblioteca lateral ou envie sua dúvida diretamente!"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedNr, setSelectedNr] = useState<NRSummary>(NR_LIBRARY[5]); // NR-35 as default active

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: "user",
      text
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      const chatHistory = messages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({
          role: m.role,
          text: m.text
        }));

      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: chatHistory
        })
      });

      if (!response.ok) {
        throw new Error("Falha ao comunicar com o servidor da IA.");
      }

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "model",
        text: data.text || "Sem resposta retornada pela IA."
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (e: any) {
      const errMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: "model",
        text: `⚠️ **Ocorreu um erro no pipeline da IA:**\n\n${e.message || "Erro desconhecido"}.\n\nPor favor revise as credenciais da API em Configurações.`
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-sans font-medium tracking-tight text-slate-900">
          Assistente Legal Avançado de NRs
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
          Tire suas dúvidas técnicas sobre a legislação brasileira de forma instantânea. O consultor interpreta 
          a validade legal, estima riscos, cita portarias específicas e sugere medidas de controle integradas ao eSocial.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Norms Library Checklist (Sidebar - 4 cols) */}
        <div className="lg:col-span-4 bg-white border border-slate-100 rounded-xl shadow-xs p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h3 className="text-sm font-sans font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-50 pb-2">
              <BookOpen className="w-4 h-4 text-slate-600" />
              Guia Rápido Normativo
            </h3>

            {/* NR tabs selection */}
            <div className="grid grid-cols-2 gap-2">
              {NR_LIBRARY.map((nr) => (
                <button
                  key={nr.id}
                  onClick={() => setSelectedNr(nr)}
                  className={`p-2.5 rounded-lg border text-left flex flex-col justify-between transition ${
                    selectedNr.id === nr.id 
                      ? "border-slate-950 bg-slate-950 text-white" 
                      : "border-slate-100 hover:bg-slate-50 text-slate-705"
                  }`}
                >
                  <span className="text-xs font-mono font-bold">{nr.name}</span>
                  <span className="text-[10px] mt-1 text-slate-400 line-clamp-1 truncate font-medium">{nr.title}</span>
                </button>
              ))}
            </div>

            {/* Short Details of Selected NR */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3.5 animate-fadeIn">
              <div>
                <h4 className="font-semibold text-slate-905 text-xs font-mono">{selectedNr.name} - {selectedNr.title}</h4>
                <p className="text-slate-600 text-[11px] mt-1.5 leading-relaxed">{selectedNr.scope}</p>
              </div>

              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Requisitos Cruciais:</span>
                <ul className="space-y-1 text-[11px] text-slate-600 list-disc pl-4">
                  {selectedNr.keyPoints.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Preset templates based on selection */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Dúvidas Frequentes (Sugestões):</span>
            <div className="space-y-1.5">
              {selectedNr.sampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  className="w-full text-left p-2 border border-slate-200 hover:border-slate-950 hover:bg-slate-50 rounded-lg text-xs leading-normal font-sans tracking-tight block text-slate-700 font-medium whitespace-normal"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Gemini Chat Interface (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-100 rounded-xl shadow-xs p-5 flex flex-col justify-between h-[620px]">
          
          {/* Conversational Screen */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin max-h-[500px]">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : ""}`}
              >
                {/* Avatar Icon */}
                <div className={`p-2 rounded-full h-8 w-8 flex items-center justify-center shrink-0 ${
                  msg.role === "user" ? "bg-slate-100 text-slate-800" : "bg-slate-950 text-white"
                }`}>
                  {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Bubble message with styling representation */}
                <div className={`p-3.5 rounded-2xl text-xs md:text-sm font-sans tracking-tight leading-relaxed ${
                  msg.role === "user" 
                    ? "bg-slate-950 text-slate-50 rounded-tr-none shadow-3xs" 
                    : "bg-slate-50 border border-slate-200 text-slate-800 rounded-tl-none space-y-3 prose max-w-none"
                }`}>
                  {msg.role === "user" ? (
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  ) : (
                    // Convert markdown to visual sections nicely
                    <div className="space-y-2 whitespace-pre-line">
                      {msg.text.split("\n").map((line, i) => {
                        if (line.startsWith("###")) {
                          return <h4 key={i} className="text-slate-900 font-bold border-b border-slate-200 pb-1 pt-2 my-1 text-sm">{line.replace("###", "").trim()}</h4>;
                        } else if (line.startsWith("##")) {
                          return <h3 key={i} className="text-slate-900 font-bold border-b-2 border-slate-200 pb-1.5 pt-3 my-2 text-md">{line.replace("##", "").trim()}</h3>;
                        } else if (line.startsWith("-") || line.startsWith("*")) {
                          return (
                            <div key={i} className="flex gap-2 pl-2">
                              <span>•</span>
                              <span>{line.replace(/^[-*]\s*/, "")}</span>
                            </div>
                          );
                        } else if (line.trim().startsWith("**") && line.trim().endsWith("**")) {
                          return <p key={i} className="font-bold text-slate-900">{line.replace(/\*\*/g, "")}</p>;
                        }
                        return <p key={i}>{line}</p>;
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 max-w-[80%]">
                <div className="p-2 rounded-full h-8 w-8 bg-slate-950 text-white flex items-center justify-center shrink-0 animate-pulse">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-slate-50 border border-slate-200 text-slate-500 rounded-2xl p-4 rounded-tl-none text-xs flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  <span className="font-sans ml-1 text-slate-400 font-medium">SafeOps IA está fundamentando com base nas NRs...</span>
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Message Prompt Input */}
          <div className="border-t border-slate-150 pt-3 flex gap-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
              placeholder="Pergunte ex: Qual a multa para falta de EPI de soldador?"
              disabled={isLoading}
              className="w-full border border-slate-200 rounded-xl p-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-slate-950"
            />
            <button 
              onClick={() => handleSendMessage(inputValue)}
              disabled={isLoading || !inputValue.trim()}
              className="px-4 bg-slate-950 hover:bg-slate-800 text-white rounded-xl transition cursor-pointer flex items-center justify-center disabled:bg-slate-200"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
