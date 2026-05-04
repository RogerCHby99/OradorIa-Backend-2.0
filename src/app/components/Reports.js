import { TrendingUp, TrendingDown, Calendar, Download } from "lucide-react";

export function Reports() {
  const monthlyData = [
    { month: "Ene", score, muletillas },
    { month: "Feb", score, muletillas },
    { month: "Mar", score, muletillas },
    { month: "Abr", score, muletillas },
    { month: "May", score, muletillas },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Reportes y Estadísticas</h1>
          <p className="text-slate-600">Visualiza tu progreso y evolución a lo largo del tiempo</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover-blue-700 transition-colors font-medium">
          <Download className="w-5 h-5" />
          Exportar Reporte
        </button>
      </div>

      {/* Time Period Selector */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-4">
          <Calendar className="w-5 h-5 text-slate-600" />
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium">
              Último mes
            </button>
            <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover-slate-200 transition-colors font-medium">
              Últimos 3 meses
            </button>
            <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover-slate-200 transition-colors font-medium">
              Último año
            </button>
            <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover-slate-200 transition-colors font-medium">
              Todo
            </button>
          </div>
        </div>
      </div>

      {/* Evolution Chart */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Evolución de Puntaje</h2>
        <div className="h-80 flex items-end justify-between gap-6">
          {monthlyData.map((data, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-3">
              <div className="w-full relative" style={{ height: "300px" }}>
                <div
                  className="absolute bottom-0 w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-xl transition-all hover-blue-700 hover-blue-500 cursor-pointer"
                  style={{ height: `${(data.score / 100) * 100}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
                    {data.score}
                  </div>
                </div>
              </div>
              <span className="text-sm font-medium text-slate-700">{data.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid md-cols-2 gap-6">
        {/* Muletillas Reduction */}
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Reducción de Muletillas</h2>
          <div className="h-64 flex items-end justify-between gap-4">
            {monthlyData.map((data, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3">
                <div className="w-full relative" style={{ height: "200px" }}>
                  <div
                    className="absolute bottom-0 w-full bg-gradient-to-t from-red-600 to-red-400 rounded-t-xl transition-all hover-red-700 hover-red-500 cursor-pointer"
                    style={{ height: `${(data.muletillas / 40) * 100}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
                      {data.muletillas}
                    </div>
                  </div>
                </div>
                <span className="text-sm font-medium text-slate-700">{data.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Resumen de Mejoras</h2>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-700 font-medium">Mejora en Fluidez</span>
                <div className="flex items-center gap-1 text-green-600 font-bold">
                  <TrendingUp className="w-4 h-4" />
                  +34%
                </div>
              </div>
              <div className="w-full bg-green-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: "75%" }}></div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-700 font-medium">Mejora en Claridad</span>
                <div className="flex items-center gap-1 text-blue-600 font-bold">
                  <TrendingUp className="w-4 h-4" />
                  +28%
                </div>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: "65%" }}></div>
              </div>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-700 font-medium">Mejora en Confianza</span>
                <div className="flex items-center gap-1 text-purple-600 font-bold">
                  <TrendingUp className="w-4 h-4" />
                  +26%
                </div>
              </div>
              <div className="w-full bg-purple-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: "60%" }}></div>
              </div>
            </div>

            <div className="p-4 bg-red-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-700 font-medium">Reducción Muletillas</span>
                <div className="flex items-center gap-1 text-red-600 font-bold">
                  <TrendingDown className="w-4 h-4" />
                  -66%
                </div>
              </div>
              <div className="w-full bg-red-200 rounded-full h-2">
                <div className="bg-red-600 h-2 rounded-full" style={{ width: "85%" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comparative Table */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Comparativa Mensual</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Mes</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">
                  Análisis
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">
                  Puntaje Promedio
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">
                  Muletillas
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">
                  Tiempo Total
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">
                  Cambio
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {monthlyData.map((data, i) => (
                <tr key={i} className="hover-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{data.month} 2026</td>
                  <td className="px-6 py-4 text-slate-700">{i + 4}</td>
                  <td className="px-6 py-4">
                    <span className="text-xl font-bold text-blue-600">{data.score}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm font-medium">
                      {data.muletillas}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-700">{i * 12 + 20} min</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-green-600 font-medium">
                      <TrendingUp className="w-4 h-4" />
                      +{i * 2 + 5}%
                    </div>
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
