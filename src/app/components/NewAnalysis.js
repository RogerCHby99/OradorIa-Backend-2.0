import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Square,
  Eye,
  Activity,
  Volume2,
  User,
  Smile,
  TrendingUp,
  Loader2,
  Upload,
  Sparkles,
} from "lucide-react";

export function NewAnalysis() {
  const navigate = useNavigate();
  const [cameraActive, setCameraActive] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [showTip, setShowTip] = useState("");

  const [metrics, setMetrics] = useState({
    voiceLevel,
    clarity,
    fluency,
    eyeContact,
    posture,
    expressiveness,
    confidence,
  });

  const coachMessages = [
    "¡Bienvenido a tu sesión de entrenamiento! Estoy listo para analizar tu voz, postura y lenguaje corporal. Cuando estés preparado, comienza a hablar.",
    "Excelente, estoy detectando tu rostro y postura. Puedes empezar cuando quieras.",
    "Muy bien, te estoy escuchando. Continúa con tu discurso.",
    "Excelente inicio. Tu postura es adecuada.",
    "Mantén el contacto visual con la cámara.",
    "Perfecto, tu claridad está mejorando.",
    "Habla con confianza. Lo estás haciendo muy bien.",
    "Excelente expresividad facial. Sigue así.",
    "Tu ritmo es apropiado. Mantén ese nivel.",
  ];

  const tips = [
    { text: "Mantén contacto visual", type: "eye" },
    { text: "Postura correcta", type: "posture" },
    { text: "Habla con claridad", type: "voice" },
    { text: "Buen lenguaje corporal", type: "body" },
    { text: "Excelente expresión", type: "face" },
  ];

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (isAnalyzing) {
      const timeInterval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);

      const messageInterval = setInterval(() => {
        setCurrentMessage((prev) => (prev + 1) % coachMessages.length);
      }, 8000);

      const metricsInterval = setInterval(() => {
        setMetrics({
          voiceLevel.floor(Math.random() * 30) + 70,
          clarity.floor(Math.random() * 25) + 75,
          fluency.floor(Math.random() * 20) + 80,
          eyeContact.floor(Math.random() * 35) + 65,
          posture.floor(Math.random() * 20) + 75,
          expressiveness.floor(Math.random() * 25) + 70,
          confidence.floor(Math.random() * 15) + 80,
        });
      }, 2000);

      const tipInterval = setInterval(() => {
        const randomTip = tips[Math.floor(Math.random() * tips.length)];
        setShowTip(randomTip.text);
        setTimeout(() => setShowTip(""), 3000);
      }, 10000);

      return () => {
        clearInterval(timeInterval);
        clearInterval(messageInterval);
        clearInterval(metricsInterval);
        clearInterval(tipInterval);
      };
    }
  }, [isAnalyzing]);

  const handleStartAnalysis = () => {
    if (cameraActive && micActive) {
      setIsAnalyzing(true);
      setRecordingTime(0);
      setCurrentMessage(2);
    }
  };

  const handleStopAnalysis = () => {
    setIsAnalyzing(false);
    setIsProcessing(true);
    setTimeout(() => {
      navigate("/dashboard/results/1");
    }, 3000);
  };

  const handleFileUpload = (e.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsProcessing(true);
      setTimeout(() => {
        navigate("/dashboard/results/1");
      }, 3000);
    }
  };

  const getMetricColor = (value) => {
    if (value >= 80) return "green";
    if (value >= 60) return "yellow";
    return "red";
  };

  if (isProcessing) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl p-12 border border-slate-200 text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Procesando análisis completo...</h2>
          <p className="text-slate-600 mb-8">Analizando voz, expresiones faciales, postura y lenguaje corporal</p>
          <div className="max-w-md mx-auto space-y-4">
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <span className="text-slate-700">Analizando voz y audio</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <span className="text-slate-700">Procesando expresiones faciales</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <span className="text-slate-700">Evaluando postura corporal</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg">
              <div className="w-6 h-6 bg-slate-300 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <span className="text-slate-500">Generando retroalimentación personalizada</span>
            </div>
          </div>
          <div className="w-full max-w-md mx-auto bg-slate-200 rounded-full h-2 mt-8">
            <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: "75%" }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Análisis Avanzado en Tiempo Real</h1>
          <p className="text-slate-600">Tu entrenador virtual de oratoria con análisis de voz, rostro y postura</p>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid lg-cols-3 gap-6">
        {/* Video Area - Left Side */}
        <div className="lg-span-2 space-y-4">
          {/* Video Preview */}
          <div className="bg-slate-900 rounded-2xl overflow-hidden relative" style={{ aspectRatio: "16/9" }}>
            {!cameraActive ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <VideoOff className="w-20 h-20 text-slate-600 mb-4" />
                <p className="text-slate-400 text-lg">Cámara desactivada</p>
                <p className="text-slate-500 text-sm mt-2">Activa tu cámara para comenzar el análisis</p>
              </div>
            ) : (
              <>
                {/* Simulated Video with User Silhouette */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                  <div className="relative">
                    <User className="w-64 h-64 text-slate-700" />
                    {/* Face Recognition Frame */}
                    {isAnalyzing && (
                      <>
                        <div className="absolute inset-0 border-4 border-blue-500 rounded-lg animate-pulse"></div>
                        <div className="absolute top-4 left-4 w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div className="absolute top-4 right-4 w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div className="absolute bottom-4 left-4 w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div className="absolute bottom-4 right-4 w-2 h-2 bg-blue-500 rounded-full"></div>
                      </>
                    )}
                  </div>
                </div>

                {/* Status Indicators Top */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <div className="flex items-center gap-2 px-3 py-2 bg-black/60 backdrop-blur-sm rounded-lg border border-white/20">
                    <Video className="w-4 h-4 text-green-400" />
                    <span className="text-white text-sm font-medium">Cámara activa</span>
                  </div>
                  {micActive && (
                    <div className="flex items-center gap-2 px-3 py-2 bg-black/60 backdrop-blur-sm rounded-lg border border-white/20">
                      <Mic className="w-4 h-4 text-green-400" />
                      <span className="text-white text-sm font-medium">Micrófono activo</span>
                    </div>
                  )}
                  {isAnalyzing && (
                    <div className="flex items-center gap-2 px-3 py-2 bg-red-500/80 backdrop-blur-sm rounded-lg">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      <span className="text-white text-sm font-medium">Analizando</span>
                    </div>
                  )}
                </div>

                {/* Timer Top Right */}
                {isAnalyzing && (
                  <div className="absolute top-4 right-4 px-4 py-2 bg-black/60 backdrop-blur-sm rounded-lg border border-white/20">
                    <span className="text-white text-2xl font-bold">{formatTime(recordingTime)}</span>
                  </div>
                )}

                {/* Real-time Tips Overlay */}
                {showTip && isAnalyzing && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-4 bg-blue-600/90 backdrop-blur-sm rounded-xl border border-blue-400 shadow-2xl animate-fade-in">
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-6 h-6 text-white" />
                      <span className="text-white text-lg font-medium">{showTip}</span>
                    </div>
                  </div>
                )}

                {/* Body Tracking Points */}
                {isAnalyzing && (
                  <div className="absolute inset-0 pointer-events-none">
                    {/* Simulated tracking points */}
                    <div className="absolute top-1/4 left-1/2 w-3 h-3 bg-green-400 rounded-full -translate-x-1/2 animate-pulse"></div>
                    <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></div>
                    <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Controls */}
          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setCameraActive(!cameraActive)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  cameraActive
                    ? "bg-blue-600 text-white hover-blue-700"
                    : "bg-slate-100 text-slate-700 hover-slate-200"
                }`}
              >
                {cameraActive ? <Video className="w-5 h-5" />  className="w-5 h-5" />}
                {cameraActive ? "Cámara Activa" : "Activar Cámara"}
              </button>

              <button
                onClick={() => setMicActive(!micActive)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  micActive
                    ? "bg-blue-600 text-white hover-blue-700"
                    : "bg-slate-100 text-slate-700 hover-slate-200"
                }`}
              >
                {micActive ? <Mic className="w-5 h-5" />  className="w-5 h-5" />}
                {micActive ? "Micrófono Activo" : "Activar Micrófono"}
              </button>

              {!isAnalyzing ? (
                <button
                  onClick={handleStartAnalysis}
                  disabled={!cameraActive || !micActive}
                  className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover-blue-700 hover-blue-800 transition-all font-medium shadow-lg disabled-50 disabled-not-allowed"
                >
                  <Activity className="w-5 h-5" />
                  Comenzar Análisis
                </button>
              ) : (
                <button
                  onClick={handleStopAnalysis}
                  className="flex items-center gap-2 px-8 py-3 bg-red-600 text-white rounded-lg hover-red-700 transition-all font-medium shadow-lg"
                >
                  <Square className="w-5 h-5" />
                  Finalizar Sesión
                </button>
              )}
            </div>
          </div>

          {/* Upload Alternative */}
          {!isAnalyzing && (
            <div className="bg-white rounded-xl p-6 border-2 border-dashed border-slate-300 hover-blue-400 transition-colors">
              <input
                type="file"
                accept="audio/*,video/*"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer flex items-center justify-center gap-3">
                <Upload className="w-6 h-6 text-slate-600" />
                <div>
                  <span className="font-medium text-slate-900">Subir archivo de audio o video</span>
                  <span className="text-sm text-slate-600 ml-2">MP3, WAV, MP4, MOV</span>
                </div>
              </label>
            </div>
          )}
        </div>

        {/* AI Coach - Right Side */}
        <div className="space-y-4">
          {/* AI Coach Card */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">OradorIA Coach</h3>
                <p className="text-blue-100 text-sm">Tu entrenador virtual</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 min-h-[120px]">
              <p className="text-white leading-relaxed">
                {isAnalyzing ? coachMessages[currentMessage]  ? 1 }
              </p>
            </div>

            {isAnalyzing && (
              <div className="mt-4 flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-sm rounded-lg">
                <Activity className="w-4 h-4 text-green-300 animate-pulse" />
                <span className="text-sm text-blue-100">Analizando en tiempo real...</span>
              </div>
            )}
          </div>

          {/* Real-time Metrics */}
          {isAnalyzing && (
            <div className="bg-white rounded-xl p-6 border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Métricas en Tiempo Real
              </h3>

              <div className="space-y-4">
                {/* Voice Level */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Volume2 className="w-4 h-4 text-slate-600" />
                      <span className="text-sm font-medium text-slate-700">Nivel de voz</span>
                    </div>
                    <span className={`text-sm font-bold text-${getMetricColor(metrics.voiceLevel)}-600`}>
                      {metrics.voiceLevel}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`bg-${getMetricColor(metrics.voiceLevel)}-600 h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${metrics.voiceLevel}%` }}
                    ></div>
                  </div>
                </div>

                {/* Clarity */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-slate-600" />
                      <span className="text-sm font-medium text-slate-700">Claridad</span>
                    </div>
                    <span className={`text-sm font-bold text-${getMetricColor(metrics.clarity)}-600`}>
                      {metrics.clarity}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`bg-${getMetricColor(metrics.clarity)}-600 h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${metrics.clarity}%` }}
                    ></div>
                  </div>
                </div>

                {/* Eye Contact */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-slate-600" />
                      <span className="text-sm font-medium text-slate-700">Contacto visual</span>
                    </div>
                    <span className={`text-sm font-bold text-${getMetricColor(metrics.eyeContact)}-600`}>
                      {metrics.eyeContact}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`bg-${getMetricColor(metrics.eyeContact)}-600 h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${metrics.eyeContact}%` }}
                    ></div>
                  </div>
                </div>

                {/* Posture */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-slate-600" />
                      <span className="text-sm font-medium text-slate-700">Postura</span>
                    </div>
                    <span className={`text-sm font-bold text-${getMetricColor(metrics.posture)}-600`}>
                      {metrics.posture}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`bg-${getMetricColor(metrics.posture)}-600 h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${metrics.posture}%` }}
                    ></div>
                  </div>
                </div>

                {/* Expressiveness */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Smile className="w-4 h-4 text-slate-600" />
                      <span className="text-sm font-medium text-slate-700">Expresividad</span>
                    </div>
                    <span className={`text-sm font-bold text-${getMetricColor(metrics.expressiveness)}-600`}>
                      {metrics.expressiveness}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`bg-${getMetricColor(metrics.expressiveness)}-600 h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${metrics.expressiveness}%` }}
                    ></div>
                  </div>
                </div>

                {/* Confidence */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-slate-600" />
                      <span className="text-sm font-medium text-slate-700">Confianza</span>
                    </div>
                    <span className={`text-sm font-bold text-${getMetricColor(metrics.confidence)}-600`}>
                      {metrics.confidence}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`bg-${getMetricColor(metrics.confidence)}-600 h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${metrics.confidence}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tips */}
          {!isAnalyzing && (
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-slate-900 mb-3">Consejos para el análisis</h4>
              <ul className="space-y-2 text-slate-700 text-sm">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                  <span>Posiciónate frente a la cámara con buena iluminación</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                  <span>Mantén contacto visual con la cámara</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                  <span>Habla de forma natural y clara</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                  <span>El análisis mínimo es de 30 segundos</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
