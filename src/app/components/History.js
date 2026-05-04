import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, Calendar, TrendingUp, TrendingDown, Mic2 } from "lucide-react";

export function History() {
  const [filter, setFilter] = useState("all");

  const analyses = [
    {
      id: "1",
      title: "Presentación de ventas Q1",
      date: "2026-05-02",
      time: "14",
      score,
      duration: "5",
      muletillas,
      trend: "up",
      change: "+5",
    },
    {
      id: "2",
      title: "Pitch para inversores",
      date: "2026-05-01",
      time: "10",
      score,
      duration: "8",
      muletillas,
      trend: "up",
      change: "+3",
    },
    {
      id: "3",
      title: "Discurso motivacional",
      date: "2026-04-30",
      time: "16",
      score,
      duration: "3",
      muletillas,
      trend: "down",
      change: "-2",
    },
    {
      id: "4",
      title: "Reunión de equipo",
      date: "2026-04-29",
      time: "09",
      score,
      duration: "6",
      muletillas,
      trend: "up",
      change: "+7",
    },
    {
      id: "5",
      title: "Capacitación interna",
      date: "2026-04-28",
      time: "11",
      score,
      duration: "12",
      muletillas,
      trend: "up",
      change: "+4",
    },
    {
      id: "6",
      title: "Presentación de proyecto",
      date: "2026-04-27",
      time: "15",
      score,
      duration: "7",
      muletillas,
      trend: "down",
      change: "-3",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Historial de Análisis</h1>
        <p className="text-slate-600">Revisa todos tus análisis anteriores y su progreso</p>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex flex-col md-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar análisis..."
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus-none focus-2 focus-blue-600 focus-transparent"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2.5 rounded-lg font-medium transition-colors ${
                filter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover-slate-200"
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilter("week")}
              className={`px-4 py-2.5 rounded-lg font-medium transition-colors ${
                filter === "week"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover-slate-200"
              }`}
            >
              Esta semana
            </button>
            <button
              onClick={() => setFilter("month")}
              className={`px-4 py-2.5 rounded-lg font-medium transition-colors ${
                filter === "month"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover-slate-200"
              }`}
            >
              Este mes
            </button>
            <button className="px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg hover-slate-200 transition-colors font-medium flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filtrar
            </button>
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid md-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="text-slate-600 mb-2">Total de análisis</div>
          <div className="text-3xl font-bold text-slate-900">24</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="text-slate-600 mb-2">Puntaje promedio</div>
          <div className="text-3xl font-bold text-blue-600">83</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="text-slate-600 mb-2">Mejor puntaje</div>
          <div className="text-3xl font-bold text-green-600">92</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="text-slate-600 mb-2">Tiempo total</div>
          <div className="text-3xl font-bold text-purple-600">2h 34m</div>
        </div>
      </div>

      {/* Analysis List */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">
                  Análisis
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">
                  Fecha
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">
                  Duración
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">
                  Puntaje
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">
                  Muletillas
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">
                  Tendencia
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">
                  Acción
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {analyses.map((analysis) => (
                <tr key={analysis.id} className="hover-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                        <Mic2 className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">{analysis.title}</div>
                        <div className="text-sm text-slate-500">{analysis.time}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-700">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {new Date(analysis.date).toLocaleDateString("es-ES", {
                        day: "numeric",
                        month: "short",
                      })}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-700">{analysis.duration}</td>
                  <td className="px-6 py-4">
                    <span className="text-2xl font-bold text-blue-600">{analysis.score}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm font-medium">
                      {analysis.muletillas}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div
                      className={`flex items-center gap-1 ${
                        analysis.trend === "up" ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {analysis.trend === "up" ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span className="font-medium">{analysis.change}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      to={`/dashboard/results/${analysis.id}`}
                      className="text-blue-600 hover-blue-700 font-medium"
                    >
                      Ver detalles
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
