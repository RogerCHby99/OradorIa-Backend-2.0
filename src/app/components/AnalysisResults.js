import { Link } from "react-router-dom";
import {
  Download,
  RotateCcw,
  Target,
  Volume2,
  Gauge,
  Heart,
  MessageSquare,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

export function AnalysisResults() {
  const overallScore = 87;

  const metrics = [
    { label: "Fluidez", score, icon, color: "green" },
    { label: "Claridad", score, icon, color: "blue" },
    { label: "Velocidad", score, icon, color: "yellow" },
    { label: "Confianza", score, icon, color: "purple" },
  ];

  const fillerWords = [
    { word: "eh", count },
    { word: "mmm", count },
    { word: "este", count },
    { word: "pues", count },
  ];

  const transcript = `Buenos días a todos. Hoy quiero eh... presentarles nuestro nuevo producto. Este... mmm... es una solución innovadora que... pues... va a revolucionar el mercado.

Nuestro equipo ha trabajado, eh... muy duro para desarrollar este... mmm... producto. Las características principales son... pues... la facilidad de uso y la... eh... eficiencia.

Creemos que este... mmm... producto puede ayudar a muchas empresas a... pues... mejorar sus procesos. Estamos muy emocionados por... eh... compartir esto con ustedes.`;

  const recommendations = [
    {
      type: "success",
      title: "Excelente ritmo",
      description: "Tu velocidad de habla es ideal. Mantienes un ritmo que permite a la audiencia seguirte fácilmente.",
    },
    {
      type: "warning",
      title: "Reducir muletillas",
      description: "Identifica tus muletillas más frecuentes ('eh', 'mmm') y practica pausas conscientes en su lugar.",
    },
    {
      type: "info",
      title: "Mejora la proyección",
      description: "Aumenta ligeramente el volumen en momentos clave para enfatizar puntos importantes.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Resultados del Análisis</h1>
          <p className="text-slate-600">Análisis realizado el 2 de mayo, 2026</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-slate-300 text-slate-700 rounded-lg hover-slate-50 transition-colors font-medium">
            <Download className="w-5 h-5" />
            Descargar PDF
          </button>
          <Link
            to="/dashboard/new-analysis"
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover-blue-700 transition-colors font-medium"
          >
            <RotateCcw className="w-5 h-5" />
            Nuevo Análisis
          </Link>
        </div>
      </div>

      {/* Overall Score */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 text-white">
        <div className="grid md-cols-2 gap-8 items-center">
          <div>
            <div className="text-blue-100 mb-2">Puntaje General</div>
            <div className="text-7xl font-bold mb-4">{overallScore}</div>
            <div className="flex items-center gap-2 text-blue-100">
              <TrendingUp className="w-5 h-5" />
              <span>+8% desde tu último análisis</span>
            </div>
          </div>
          <div className="relative">
            <svg className="w-64 h-64 mx-auto" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="20"
              />
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke="white"
                strokeWidth="20"
                strokeDasharray={`${(overallScore / 100) * 502.4} 502.4`}
                strokeLinecap="round"
                transform="rotate(-90 100 100)"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold">Excelente</div>
                <div className="text-blue-100">Desempeño</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid md-cols-2 lg-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="bg-white rounded-xl p-6 border border-slate-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-${metric.color}-100 rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${metric.color}-600`} />
                </div>
                <div className="text-3xl font-bold text-slate-900">{metric.score}</div>
              </div>
              <div className="text-slate-700 font-medium mb-2">{metric.label}</div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className={`bg-${metric.color}-600 h-2 rounded-full`}
                  style={{ width: `${metric.score}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Transcript and Filler Words */}
      <div className="grid lg-cols-3 gap-6">
        {/* Transcript */}
        <div className="lg-span-2 bg-white rounded-xl p-6 border border-slate-200">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-5 h-5 text-slate-700" />
            <h2 className="text-xl font-bold text-slate-900">Transcripción</h2>
          </div>
          <div className="bg-slate-50 rounded-lg p-6 max-h-96 overflow-y-auto">
            <p className="text-slate-700 leading-relaxed whitespace-pre-line">
              {transcript.split(/\b(eh|mmm|este|pues)\b/g).map((part, i) => {
                if (["eh", "mmm", "este", "pues"].includes(part)) {
                  return (
                    <span key={i} className="bg-red-100 text-red-700 px-1 rounded font-medium">
                      {part}
                    </span>
                  );
                }
                return <span key={i}>{part}</span>;
              })}
            </p>
          </div>
        </div>

        {/* Filler Words */}
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Muletillas Detectadas</h2>
          <div className="space-y-3">
            {fillerWords.map((filler) => (
              <div key={filler.word} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <span className="font-medium text-slate-900">"{filler.word}"</span>
                <span className="text-2xl font-bold text-red-600">{filler.count}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-slate-50 rounded-lg">
            <div className="text-sm text-slate-600 mb-1">Total de muletillas</div>
            <div className="text-3xl font-bold text-slate-900">30</div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-2 mb-6">
          <Lightbulb className="w-5 h-5 text-slate-700" />
          <h2 className="text-xl font-bold text-slate-900">Recomendaciones de IA</h2>
        </div>
        <div className="space-y-4">
          {recommendations.map((rec, i) => {
            const Icon =
              rec.type === "success"
                ? CheckCircle2
                .type === "warning"
                ? AlertCircle
                ;
            const bgColor =
              rec.type === "success"
                ? "bg-green-50"
                .type === "warning"
                ? "bg-yellow-50"
                : "bg-blue-50";
            const iconColor =
              rec.type === "success"
                ? "text-green-600"
                .type === "warning"
                ? "text-yellow-600"
                : "text-blue-600";

            return (
              <div key={i} className={`flex gap-4 p-4 ${bgColor} rounded-lg`}>
                <Icon className={`w-6 h-6 ${iconColor} flex-shrink-0 mt-1`} />
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{rec.title}</h3>
                  <p className="text-slate-700">{rec.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Stats */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Estadísticas Detalladas</h2>
        <div className="grid md-cols-3 gap-6">
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="text-sm text-slate-600 mb-1">Duración total</div>
            <div className="text-2xl font-bold text-slate-900">5/div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="text-sm text-slate-600 mb-1">Palabras por minuto</div>
            <div className="text-2xl font-bold text-slate-900">142</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="text-sm text-slate-600 mb-1">Pausas detectadas</div>
            <div className="text-2xl font-bold text-slate-900">18</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="text-sm text-slate-600 mb-1">Palabras únicas</div>
            <div className="text-2xl font-bold text-slate-900">87</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="text-sm text-slate-600 mb-1">Variación de tono</div>
            <div className="text-2xl font-bold text-slate-900">Alta</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="text-sm text-slate-600 mb-1">Energía vocal</div>
            <div className="text-2xl font-bold text-slate-900">Buena</div>
          </div>
        </div>
      </div>
    </div>
  );
}
