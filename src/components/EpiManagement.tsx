import React, { useState, useRef, useEffect } from "react";
import { 
  Shield, 
  Search, 
  Check, 
  AlertTriangle, 
  User, 
  FileText, 
  Fingerprint, 
  Award, 
  RefreshCw, 
  Signature as SignatureIcon,
  Camera, 
  CheckCircle, 
  Download, 
  FileCheck,
  X,
  Info
} from "lucide-react";
import { EPIOption, Employee, EPIReceipt } from "../types";

const EPI_OPTIONS: EPIOption[] = [
  { id: "1", name: "Capacete de Proteção Tipo Carneira", caDefault: "29792", lifetimeDays: 365, category: "Proteção da Cabeça" },
  { id: "2", name: "Óculos de Proteção Incolor Anti-risco", caDefault: "10346", lifetimeDays: 180, category: "Proteção Visual" },
  { id: "3", name: "Protetor Auricular Tipo Plug Silicone (15dB)", caDefault: "11512", lifetimeDays: 60, category: "Proteção Auditiva" },
  { id: "4", name: "Abafador Tipo Concha Confort (22dB)", caDefault: "28430", lifetimeDays: 365, category: "Proteção Auditiva" },
  { id: "5", name: "Luva de Raspa para Soldagem Química", caDefault: "31422", lifetimeDays: 45, category: "Proteção das Mãos" },
  { id: "6", name: "Calçado de Segurança com biqueira de aço", caDefault: "45210", lifetimeDays: 270, category: "Proteção dos Pés" },
  { id: "7", name: "Respirador Semifacial PFF2 contra Fumos", caDefault: "35240", lifetimeDays: 15, category: "Proteção Respiratória" },
];

interface EpiManagementProps {
  employees: Employee[];
  receipts: EPIReceipt[];
  onAddReceipt: (receipt: EPIReceipt) => void;
}

export default function EpiManagement({ employees, receipts, onAddReceipt }: EpiManagementProps) {
  const [selectedEpi, setSelectedEpi] = useState<EPIOption>(EPI_OPTIONS[0]);
  const [caInput, setCaInput] = useState<string>(EPI_OPTIONS[0].caDefault);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | "">(employees[0] || "");
  const [searchTerm, setSearchTerm] = useState("");

  // C.A. Validation Simulation
  const [isValidatingCa, setIsValidatingCa] = useState(false);
  const [caValidationStatus, setCaValidationStatus] = useState<"not_verified" | "valid" | "invalid">("not_verified");
  const [caDetails, setCaDetails] = useState<string>("");

  // Biometric options
  const [biometricMethod, setBiometricMethod] = useState<"signature" | "facial" | "digital">("signature");
  
  // Signature Canvas state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isSignEmpty, setIsSignEmpty] = useState(true);
  const isDrawing = useRef(false);

  // Facial Recognition State
  const [cameraActive, setCameraActive] = useState(false);
  const [isScanningFace, setIsScanningFace] = useState(false);
  const [faceScanSuccess, setFaceScanSuccess] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [snapshot, setSnapshot] = useState<string | null>(null);

  // Digital fingerprint state
  const [isScanningFingerprint, setIsScanningFingerprint] = useState(false);
  const [fingerprintSuccess, setFingerprintSuccess] = useState(false);

  // Document Modal trigger
  const [viewingReceipt, setViewingReceipt] = useState<EPIReceipt | null>(null);

  useEffect(() => {
    setCaInput(selectedEpi.caDefault);
    setCaValidationStatus("not_verified");
    setCaDetails("");
  }, [selectedEpi]);

  // Handle CA validate
  const handleValidateCa = () => {
    if (!caInput.trim()) return;
    setIsValidatingCa(true);
    setCaValidationStatus("not_verified");
    
    setTimeout(() => {
      setIsValidatingCa(false);
      // Simulate validation. Let's make anything with "99" invalid to showcase error feedback
      if (caInput.endsWith("99")) {
        setCaValidationStatus("invalid");
        setCaDetails("CERTIFICADO EXPIRADO no Ministério do Trabalho e Emprego. Equipamento impróprio para uso.");
      } else {
        setCaValidationStatus("valid");
        const eqName = selectedEpi.name;
        setCaDetails(`C.A. Ativo e Válido até 18/12/2028. Fabricante: OSH Global Ltda. Equipamento: ${eqName}. Atende NR-06.`);
      }
    }, 1200);
  };

  // Canvas drawing handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    isDrawing.current = true;
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#0f172a";
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    setIsSignEmpty(false);
  };

  const stopDrawing = () => {
    isDrawing.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setIsSignEmpty(true);
  };

  // Camera capture simulation
  const startCamera = async () => {
    setCameraActive(true);
    setFaceScanSuccess(false);
    setSnapshot(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (e) {
      console.warn("Camera media forbidden or unsupported inside iframe. Falling back to simulator.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
    }
    setCameraActive(false);
  };

  const simulateFaceScan = () => {
    setIsScanningFace(true);
    setTimeout(() => {
      setIsScanningFace(false);
      setFaceScanSuccess(true);
      // Create a mock canvas screenshot or placeholder
      setSnapshot("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'><rect width='100' height='100' fill='%230f172a'/><circle cx='50' cy='50' r='30' stroke='white' fill='none'/></svg>");
      stopCamera();
    }, 1800);
  };

  // Fingerprint reader simulation
  const handleFingerprintScan = () => {
    setIsScanningFingerprint(true);
    setFingerprintSuccess(false);
    setTimeout(() => {
      setIsScanningFingerprint(false);
      setFingerprintSuccess(true);
    }, 1500);
  };

  // Form submit handler
  const handleIssueEpi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmployee) {
      alert("Selecione um funcionário antes de emitir!");
      return;
    }

    if (caValidationStatus !== "valid") {
      alert("A validação de C.A. junto ao Ministério do Trabalho é obrigatória antes de confirmar a entrega física.");
      return;
    }

    // Capture biometric confirmation details
    let sigDataUrl = "";
    if (biometricMethod === "signature") {
      if (isSignEmpty || !canvasRef.current) {
        alert("O trabalhador precisa assinar o termo de recebimento.");
        return;
      }
      sigDataUrl = canvasRef.current.toDataURL();
    } else if (biometricMethod === "facial") {
      if (!faceScanSuccess) {
        alert("O escaneamento facial de segurança é obrigatório.");
        return;
      }
      sigDataUrl = "/assets/biometric_face_scanned.png";
    } else {
      if (!fingerprintSuccess) {
        alert("A leitura digital biométrica é obrigatória para este método.");
        return;
      }
      sigDataUrl = "/assets/biometric_fingerprint_scanned.png";
    }

    const today = new Date();
    const expiry = new Date();
    expiry.setDate(today.getDate() + selectedEpi.lifetimeDays);

    const token = `EPI-S2240-${Math.random().toString(36).substring(2, 8).toUpperCase()}-${selectedEpi.caDefault}`;

    const newReceipt: EPIReceipt = {
      id: `rcpt-${Date.now()}`,
      employeeName: selectedEmployee.name,
      employeeCpf: selectedEmployee.cpf,
      epiName: selectedEpi.name,
      caNumber: caInput,
      issueDate: today.toISOString().split("T")[0],
      expiryDate: expiry.toISOString().split("T")[0],
      verificationType: biometricMethod,
      signatureData: sigDataUrl,
      verificationToken: token
    };

    onAddReceipt(newReceipt);
    
    // Reset inputs
    clearCanvas();
    setFaceScanSuccess(false);
    setFingerprintSuccess(false);
    setSnapshot(null);
    alert(`EPI entregue com sucesso juridicamente! XML S-2240 enfileirado no eSocial com Token: ${token}`);
  };

  // Filtered employees
  const filteredEmployees = employees.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.cpf.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-sans font-medium tracking-tight text-slate-900">
          Controle Digital de EPI e C.A.
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
          Garanta conformidade absoluta com a NR-06. Registre a entrega física de EPIs com biometria facial, 
          validação de validade de C.A. ativo nas tabelas do MTE e geração do termo que atende às exigências do evento S-2240.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: PPE Delivery Form (span 7) */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleIssueEpi} className="bg-white border border-slate-100 rounded-xl shadow-xs p-6 space-y-6">
            <h3 className="text-md font-sans font-semibold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-600" />
              Formulário de Entrega Segura S-2240
            </h3>

            {/* Step 1: Employee search and select */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                1. Seleção do Trabalhador
              </label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input 
                  type="text"
                  placeholder="Pesquisar funcionário por nome ou CPF..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950"
                />
              </div>

              {searchTerm && filteredEmployees.length > 0 && (
                <div className="border border-slate-200 rounded-lg max-h-40 overflow-y-auto bg-white shadow-sm z-10 relative">
                  {filteredEmployees.map((emp) => (
                    <div 
                      key={emp.id}
                      onClick={() => {
                        setSelectedEmployee(emp);
                        setSearchTerm("");
                      }}
                      className="p-2.5 hover:bg-slate-50 cursor-pointer text-xs flex justify-between items-center"
                    >
                      <div>
                        <strong className="text-slate-900 block">{emp.name}</strong>
                        <span className="text-slate-450 text-[10px]">CPF: {emp.cpf} | Cargo: {emp.role}</span>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                        emp.asoStatus === "Válido" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
                      }`}>
                        ASO {emp.asoStatus}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {selectedEmployee ? (
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-slate-950 text-white p-2 rounded-full">
                      <User className="text-white w-4 h-4" />
                    </div>
                    <div>
                      <strong className="text-slate-800 text-sm block">{selectedEmployee.name}</strong>
                      <span className="text-xs text-slate-500">CPF: {selectedEmployee.cpf} | {selectedEmployee.role} ({selectedEmployee.sector})</span>
                    </div>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setSelectedEmployee("")}
                    className="text-xs font-semibold text-red-600 hover:text-red-800"
                  >
                    Alterar
                  </button>
                </div>
              ) : (
                <p className="text-red-500 text-xs font-medium bg-red-50/50 p-2 rounded border border-red-100">
                  Nenhum trabalhador selecionado. Por favor use a busca acima para vincular.
                </p>
              )}
            </div>

            {/* Step 2: Equipment selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  2. Equipamento (EPI)
                </label>
                <select 
                  value={selectedEpi.id}
                  onChange={(e) => {
                    const found = EPI_OPTIONS.find(o => o.id === e.target.value);
                    if (found) setSelectedEpi(found);
                  }}
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950"
                >
                  {EPI_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>{opt.name}</option>
                  ))}
                </select>
                <div className="text-[11px] text-slate-400">
                  Validade estimada em uso: <strong>{selectedEpi.lifetimeDays} dias</strong>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider flex justify-between items-center">
                  <span>Número do C.A.</span>
                  <span className="text-[10px] text-slate-400 font-normal">Ex: Termina com 99 p/ simular vencido</span>
                </label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={caInput}
                    onChange={(e) => setCaInput(e.target.value)}
                    placeholder="Número Certificado"
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950 font-mono"
                  />
                  <button 
                    type="button"
                    onClick={handleValidateCa}
                    disabled={isValidatingCa}
                    className="px-4 py-2 bg-slate-950 hover:bg-slate-900 disabled:bg-slate-200 text-white font-medium text-xs rounded-lg flex items-center gap-1.5 shrink-0 transition"
                  >
                    {isValidatingCa ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : "Validar C.A."}
                  </button>
                </div>
              </div>
            </div>

            {/* C.A. results banner */}
            {caValidationStatus === "valid" && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-850 p-3.5 rounded-lg text-xs space-y-1">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>CONFORMIDADE DO CERTIFICADO VALIDADA</span>
                </div>
                <p className="text-emerald-700/90">{caDetails}</p>
              </div>
            )}

            {caValidationStatus === "invalid" && (
              <div className="bg-red-50 border border-red-200 text-red-850 p-3.5 rounded-lg text-xs space-y-1">
                <div className="flex items-center gap-2 font-semibold">
                  <AlertTriangle className="w-4 h-4 text-red-650 shrink-0" />
                  <span>EMISSÃO IMPEDIDA - C.A. INVÁLIDO</span>
                </div>
                <p className="text-red-700">{caDetails}</p>
                <p className="text-[11px] font-sans font-medium text-red-800">Fornecer este equipamento sujeita a empresa a penalidades administrativas.</p>
              </div>
            )}

            {caValidationStatus === "not_verified" && (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3.5 rounded-lg text-xs flex items-center gap-2.5">
                <Info className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Clique em <strong>Validar C.A.</strong> antes de dar o aceite biométrico do trabalhador.</span>
              </div>
            )}

            {/* Step 3: Biometric acceptance options */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                3. Assinatura & Protocolo de Inspeção Biométrica
              </label>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setBiometricMethod("signature")}
                  className={`p-2.5 border rounded-lg text-center font-medium text-xs flex flex-col items-center justify-center gap-1.5 transition ${
                    biometricMethod === "signature" ? "border-slate-805 bg-slate-950 text-white" : "border-slate-200 hover:bg-slate-50 text-slate-705"
                  }`}
                >
                  <SignatureIcon className="w-4 h-4" />
                  <span>Desenhar Assinatura</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setBiometricMethod("facial"); startCamera(); }}
                  className={`p-2.5 border rounded-lg text-center font-medium text-xs flex flex-col items-center justify-center gap-1.5 transition ${
                    biometricMethod === "facial" ? "border-slate-805 bg-slate-950 text-white" : "border-slate-200 hover:bg-slate-50 text-slate-705"
                  }`}
                >
                  <Camera className="w-4 h-4" />
                  <span>Biometria Facial</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setBiometricMethod("digital"); stopCamera(); }}
                  className={`p-2.5 border rounded-lg text-center font-medium text-xs flex flex-col items-center justify-center gap-1.5 transition ${
                    biometricMethod === "digital" ? "border-slate-805 bg-slate-950 text-white" : "border-slate-200 hover:bg-slate-50 text-slate-705"
                  }`}
                >
                  <Fingerprint className="w-4 h-4" />
                  <span>Impressão Digital</span>
                </button>
              </div>

              {/* Dynamic biometric viewport */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center">
                {biometricMethod === "signature" && (
                  <div className="w-full max-w-sm space-y-2">
                    <p className="text-[11px] text-slate-500 text-center mb-1">
                      O operário deve desenhar sua assinatura digital de liberação no grid abaixo:
                    </p>
                    <canvas 
                      ref={canvasRef}
                      width={380}
                      height={150}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                      className="border-2 border-dashed border-slate-300 rounded-lg bg-white w-full h-[150px] cursor-crosshair touch-none"
                    />
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Status: {isSignEmpty ? "Pendente" : "Assinado"}</span>
                      <button 
                        type="button" 
                        onClick={clearCanvas}
                        className="text-slate-600 font-semibold hover:text-slate-900"
                      >
                        Limpar Desenho
                      </button>
                    </div>
                  </div>
                )}

                {biometricMethod === "facial" && (
                  <div className="w-full max-w-sm space-y-3 flex flex-col items-center">
                    <p className="text-[11px] text-slate-500 text-center">
                      Escaneamento facial de segurança com enquadramento ativo de EPI.
                    </p>

                    {cameraActive ? (
                      <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden border border-slate-305">
                        <video 
                          ref={videoRef} 
                          autoPlay 
                          playsInline 
                          className="w-full h-full object-cover scale-x-[-1]"
                        />
                        {/* High-tech HUD grid overlay */}
                        <div className="absolute inset-0 border-2 border-sky-400/40 m-6 flex items-center justify-center animate-pulse">
                          <span className="text-sky-400 text-[10px] font-mono absolute top-2 left-2">FACIAL ID LOCK</span>
                          <span className="text-sky-400 text-[10px] font-mono absolute bottom-2 right-2">READY</span>
                          <div className="w-12 h-12 border-t-2 border-l-2 border-cyan-400 absolute top-0 left-0" />
                          <div className="w-12 h-12 border-t-2 border-r-2 border-cyan-400 absolute top-0 right-0" />
                          <div className="w-12 h-12 border-b-2 border-l-2 border-cyan-400 absolute bottom-0 left-0" />
                          <div className="w-12 h-12 border-b-2 border-r-2 border-cyan-400 absolute bottom-0 right-0" />
                          <div className="h-[1px] w-full bg-cyan-400/35 relative animate-bounce" />
                        </div>
                      </div>
                    ) : faceScanSuccess ? (
                      <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-lg w-full text-center space-y-2">
                        <Check className="w-8 h-8 text-emerald-600 mx-auto animate-bounce" />
                        <h4 className="font-semibold text-emerald-800 text-xs uppercase tracking-wide">Face Confirmada com Sucesso</h4>
                        <p className="text-[11px] text-slate-500">Log de biometria facial anexado e emparelhado com CPF do trabalhador.</p>
                      </div>
                    ) : (
                      <div className="py-8 text-slate-400 text-center space-y-2">
                        <Camera className="w-10 h-10 text-slate-300 mx-auto" />
                        <p className="text-xs">Clique no botão para iniciar escaneamento simulado.</p>
                      </div>
                    )}

                    {!faceScanSuccess && (
                      <button
                        type="button"
                        onClick={cameraActive ? simulateFaceScan : startCamera}
                        disabled={isScanningFace}
                        className="px-4 py-2 bg-slate-950 text-white font-medium text-xs rounded-lg flex items-center gap-1 px-5 hover:bg-slate-800"
                      >
                        {isScanningFace ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            Escaneando...
                          </>
                        ) : cameraActive ? "Capturar Face" : "Iniciar Câmera"}
                      </button>
                    )}
                  </div>
                )}

                {biometricMethod === "digital" && (
                  <div className="w-full max-w-sm flex flex-col items-center py-4 space-y-4">
                    <p className="text-[11px] text-slate-500 text-center">
                      Pressione a região indicada na tela para simular leitura de sensor óptico de impressão digital.
                    </p>

                    <button 
                      type="button"
                      onClick={handleFingerprintScan}
                      disabled={isScanningFingerprint || fingerprintSuccess}
                      className={`h-24 w-24 rounded-full flex flex-col items-center justify-center border-2 border-dashed ${
                        fingerprintSuccess 
                          ? "bg-emerald-50 border-emerald-400 text-emerald-600 animate-fadeIn" 
                          : isScanningFingerprint 
                            ? "bg-sky-50 border-sky-400 text-sky-600 animate-pulse" 
                            : "bg-slate-100 border-slate-300 text-slate-400 hover:border-slate-850 hover:bg-slate-50 transition"
                      }`}
                    >
                      {fingerprintSuccess ? (
                        <Check className="w-8 h-8 text-emerald-600 animate-scaleUp" />
                      ) : isScanningFingerprint ? (
                        <RefreshCw className="w-8 h-8 animate-spin" />
                      ) : (
                        <Fingerprint className="w-8 h-8" />
                      )}
                    </button>

                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 text-center">
                      {fingerprintSuccess ? (
                        <span className="text-emerald-700">BIOMETRIA DIGITAL VINCULADA</span>
                      ) : isScanningFingerprint ? (
                        <span className="text-sky-600">LENDO IMPRESSÃO...</span>
                      ) : "TOQUE NO SENSOR"}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <button 
              type="submit"
              disabled={caValidationStatus !== "valid"}
              className="w-full py-3 bg-slate-950 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 text-white font-semibold text-sm rounded-xl transition cursor-pointer flex items-center justify-center gap-2"
            >
              <FileCheck className="w-4 h-4" />
              Emitir e Enviar eSocial S-2240
            </button>
          </form>
        </div>

        {/* Right column: Receipts list & audit records (span 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-100 rounded-xl shadow-xs p-6 space-y-4">
            <h3 className="text-md font-sans font-semibold text-slate-900 border-b border-slate-100 pb-2">
              Histórico de Entregas (Auditoria Ativa)
            </h3>

            <div className="space-y-3 overflow-y-auto max-h-[500px]">
              {receipts.length === 0 ? (
                <div className="py-8 text-center text-slate-400 space-y-2">
                  <FileText className="w-8 h-8 mx-auto text-slate-300" />
                  <p className="text-xs">Nenhum EPI entregue nas últimas 24h.</p>
                </div>
              ) : (
                receipts.map((rec) => (
                  <div key={rec.id} className="border border-slate-100 hover:border-slate-300 rounded-lg p-3.5 space-y-2 transition bg-white shadow-3xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <strong className="text-slate-900 text-sm block">{rec.epiName}</strong>
                        <span className="text-slate-400 text-xs">Para: {rec.employeeName}</span>
                      </div>
                      <span className="text-[10px] font-mono bg-slate-900 text-slate-100 px-1.5 py-0.5 rounded">
                        C.A. {rec.caNumber}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-slate-500">
                      <span>Emissão: {new Date(rec.issueDate).toLocaleDateString("pt-BR")}</span>
                      <span>Vencimento: {new Date(rec.expiryDate).toLocaleDateString("pt-BR")}</span>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[9px] text-emerald-600 font-semibold flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> SIQ VALIDADO
                      </span>
                      <button 
                        onClick={() => setViewingReceipt(rec)}
                        className="text-xs text-slate-700 hover:text-slate-950 font-bold flex items-center gap-1 underline"
                      >
                        Visualizar Ficha
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PPE Sheet Dossier Modal */}
      {viewingReceipt && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-300 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-2xl relative">
            <button 
              onClick={() => setViewingReceipt(null)}
              className="absolute right-4 top-4 p-1 rounded-lg text-slate-400 hover:text-slate-650"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Structured OSH Certificate Layout */}
            <div className="border border-slate-900 p-8 rounded-xl font-serif space-y-6 bg-amber-50/5 text-slate-900 text-xs md:text-sm shadow-3xs">
              
              {/* Document Header */}
              <div className="text-center font-sans space-y-1.5 border-b-2 border-slate-900 pb-4">
                <span className="text-[10px] uppercase tracking-widest font-black text-slate-500">República Federativa do Brasil</span>
                <h2 className="text-lg font-bold">FICHA DE ENTREGA E REGISTRO DE EPI</h2>
                <p className="text-[10px] text-slate-450 font-mono">GERADO EM CONFORMIDADE COM A PORTARIA MTE 3.214/78 — NR-06 E eSOCIAL EVENTO S-2240</p>
              </div>

              {/* Company & Employee Meta */}
              <div className="grid grid-cols-2 gap-4 border-b border-slate-300 pb-4 font-sans text-xs">
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-slate-500 text-[9px] mb-1">DADOS DO EMPREGADOR</h4>
                  <p><strong>SafeOps AI Soluções Operacionais</strong></p>
                  <p>CNPJ: 14.280.954/0001-99</p>
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-slate-500 text-[9px] mb-1">DADOS DO BENEFICIÁRIO</h4>
                  <p><strong>Nome:</strong> {viewingReceipt.employeeName}</p>
                  <p><strong>CPF:</strong> {viewingReceipt.employeeCpf}</p>
                </div>
              </div>

              {/* Equipment Breakdown */}
              <div className="space-y-2">
                <h4 className="font-sans font-bold uppercase tracking-wider text-slate-500 text-[9px]">EQUIPAMENTO FORNECIDO</h4>
                <table className="w-full text-left border-collapse border border-slate-400 text-xs font-sans">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="p-2 border border-slate-450 font-bold">Equipamento</th>
                      <th className="p-2 border border-slate-450 font-bold">C.A.</th>
                      <th className="p-2 border border-slate-450 font-bold">Data de Entrega</th>
                      <th className="p-2 border border-slate-450 font-bold">Validade / Troca</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2 border border-slate-400 font-medium">{viewingReceipt.epiName}</td>
                      <td className="p-2 border border-slate-400 font-mono font-bold text-center">{viewingReceipt.caNumber}</td>
                      <td className="p-2 border border-slate-400 text-center">{new Date(viewingReceipt.issueDate).toLocaleDateString("pt-BR")}</td>
                      <td className="p-2 border border-slate-400 text-center">{new Date(viewingReceipt.expiryDate).toLocaleDateString("pt-BR")}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Legal Declarations & Obligations */}
              <div className="space-y-2 text-[10px] md:text-xs leading-relaxed text-slate-700 font-sans">
                <h4 className="font-sans font-bold uppercase tracking-wider text-slate-500 text-[9px]">DECLARAÇÃO DE RECEBIMENTO E COMPROMISSO</h4>
                <p>
                  Declaro que recebi gratuitamente da empresa o Equipamento de Proteção Individual (EPI) acima descrito, 
                  estando o mesmo em perfeitas condições de conservação e uso. Comprometo-me a utilizá-lo rigorosamente 
                  em minha jornada de trabalho, zelar pela sua integridade física e devolvê-lo imediatamente quando 
                  danificado ou quando cessarem minhas atividades laborais nesta organização, nos termos do artigo 158 da CLT 
                  e da Norma Regulamentadora 06 da Portaria MTE 3.214/78.
                </p>
              </div>

              {/* Biometric verification log signature */}
              <div className="border border-slate-350 p-4 rounded-lg flex flex-col md:flex-row justify-between items-center bg-slate-50/50 gap-4">
                <div className="space-y-2 w-full md:w-3/5 font-sans">
                  <h4 className="font-bold uppercase tracking-wider text-slate-500 text-[9px]">VALIDAÇÃO BIOMÉTRICA DE SEGURANÇA</h4>
                  <p className="text-[11px] text-slate-600">
                    Método de Assinatura: <strong className="uppercase">{viewingReceipt.verificationType}</strong>
                  </p>
                  <p className="text-[11px] font-mono text-slate-400 break-all text-[10px]">
                    Token Hash: {viewingReceipt.verificationToken}
                  </p>
                  <p className="text-[10px] text-emerald-700 font-bold">
                    ✓ Assinatura eletrônica em conformidade com MP 2.2200-2/21 (ICP-Brasil).
                  </p>
                </div>

                <div className="shrink-0 text-center space-y-1">
                  {viewingReceipt.verificationType === "signature" && viewingReceipt.signatureData ? (
                    <img 
                      src={viewingReceipt.signatureData} 
                      alt="Assinatura" 
                      className="border border-slate-300 rounded bg-white w-[180px] h-[70px] object-contain mx-auto"
                      referrerPolicy="no-referrer"
                    />
                  ) : viewingReceipt.verificationType === "facial" ? (
                    <div className="border border-emerald-400 bg-emerald-50 rounded-lg p-2 flex items-center gap-1.5 w-[180px] justify-center text-xs text-emerald-800 font-bold">
                      <Camera className="w-4 h-4 text-emerald-600" />
                      <span>FACE ID CONFIRMADO</span>
                    </div>
                  ) : (
                    <div className="border border-emerald-400 bg-emerald-50 rounded-lg p-2 flex items-center gap-1.5 w-[180px] justify-center text-xs text-emerald-800 font-bold">
                      <Fingerprint className="w-4 h-4 text-emerald-600" />
                      <span>DIGITAL REGISTRADA</span>
                    </div>
                  )}
                  <span className="text-[9px] text-slate-400 font-mono font-bold block pt-1 border-t border-slate-200">ASSINATURA DO COLABORADOR</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => window.print()}
                id="btn-print-receipt"
                className="px-4 py-2 bg-slate-950 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 hover:bg-slate-800 transition"
              >
                <Download className="w-3.5 h-3.5" />
                Imprimir Ficha
              </button>
              <button 
                onClick={() => setViewingReceipt(null)}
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
