import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

// Ensure we have Gemini client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("WARNING: GEMINI_API_KEY is not defined. AI queries will fallback to simulated answers.");
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required." });
      }

      const client = getGeminiClient();
      if (!client) {
        // Fallback simulation if key is missing or invalid so the app still functions elegantly
        return res.json({
          text: `[AVISO: Chave de API do Gemini no Painel de Segredos não encontrada. Resposta simulada por compatibilidade.]\n\nOlá! Sou o **SafeOps Assistente de IA**. Para interações em tempo real com NRs reais via LLM, configure a chave \`GEMINI_API_KEY\` nas Configurações do AI Studio.\n\n### Análise da sua consulta:\nComo sua pergunta refere-se à conformidade de normas regulamentadoras brasileiras, aqui estão as principais coordenadas legais relevantes:\n\n1. **Trabalho em Altura (NR-35):** Aplica-se a qualquer atividade executada acima de **2,00 metros do nível inferior**, onde haja risco de queda. É obrigatória a análise de risco (APR), sistema de proteção contra quedas (SPIQ) e treinamento teórico e prático de no mínimo 8 horas.\n2. **Equipamento de Proteção Individual (NR-06):** O empregador é obrigado a fornecer ao trabalhador, gratuitamente, EPI adequado ao risco, em perfeito estado de conservação e funcionamento, com Certificado de Aprovação (C.A.) válido emitido pelo órgão nacional competente.\n3. **Segurança em Instalações Elétricas (NR-10):** Estabelece requisitos mínimos para implementação de medidas de controle e sistemas preventivos. Trabalhos em alta tensão exigem habilitação adicional e autorização documentada.\n\n**O que mais você gostaria de analisar da conformidade da sua empresa?**`
        });
      }

      const contents = [];
      if (history && Array.isArray(history)) {
        for (const turn of history) {
          contents.push({
            role: turn.role === "user" ? "user" : "model",
            parts: [{ text: turn.text }]
          });
        }
      }
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction: `Você é o SafeOps AI, um Auditor e Consultor Sênior especializado em Segurança e Saúde no Trabalho (SST) no Brasil. 
Seu objetivo é auxiliar técnicos de segurança, gestores e engenheiros a cumprirem as Normas Regulamentadoras (NRs) do Ministério do Trabalho e Emprego do Brasil.
Sempre seja profissional, extremamente detalhado e cite itens específicos das NRs brasileiras (por exemplo, NR-35 para Trabalho em Altura, NR-10 para Elétrica, NR-06 para EPIs, NR-12 para Máquinas e Equipamentos, NR-18 para Construção Civil, NR-01 para Disposições Gerais e PGR).
Ofereça explicações claras, indique medidas de segurança preventivas recomendadas, sinalize os riscos jurídicos e trabalhistas cabíveis e faça as contas ou simulações financeiras necessárias para justificar os investimentos em segurança (FAP, custos de acidentes, multas NR-28).
Seja amigável e focado em engenharia de prevenção e compliance. Responda sempre em Português do Brasil com excelente formatação em Markdown (negritos, listas scannáveis, seções claras).`
        }
      });

      res.json({ text: response.text });
    } catch (e: any) {
      console.error("Gemini Error:", e);
      res.status(500).json({ error: e.message || "Erro interno do servidor ao processar a IA." });
    }
  });

  // Serve static client assets or handle development mode via Vite Dev Server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
