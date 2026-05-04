import { Link } from "react-router-dom";
import {
  TrendingUp,
  TrendingDown,
  Mic2,
  Target,
  MessageSquare,
  Clock,
  BarChart3,
} from "lucide-react";

export function DashboardHome() {
  const stats = [
    {
      label: "Total de análisis",
      value: "24",
      change: "+12%",
      trend: "up",
      icon,
      color: "blue",
    },
    {
      label: "Promedio de fluidez",
      value: "87%",
      change: "+5%",
      trend: "up",
      icon,
      color: "green",
    },
    {
      label: "Muletillas promedio",
      value: "8",
      change: "-23%",
      trend: "down",
      icon,
      color: "orange",
    },
    {
      label: "Nivel de confianza",
      value: "82%",
      change: "+8%",
      trend: "up",
      icon,
      color: "purple",
    },
  ];

  const recentAnalyses = [
    {
      id: "1",
      title: "Presentación de ventas Q1",
      date: "Hace 2 horas",
      score,
      duration: "5",
    },
    {
      id: "2",
      title: "Pitch para inversores",
      date: "Hace 1 día",
      score,
      duration: "8",
    },
    {
      id: "3",
      title: "Discurso motivacional",
      date: "Hace 2 días",
      score,
      duration: "3",
    },
    {
      id: "4",
      title: "Reunión de equipo",
      date: "Hace 3 días",
      score,
      duration: "6",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
        <p className="text-slate-600">Bienvenido de nuevo, Juan. Aquí está tu progreso.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md-cols-2 lg-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-6 border border-slate-200">
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 bg-${stat.color}-100 rounded-xl flex items-center justify-center`}
                >
                  <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm font-medium ${
                    stat.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Progress Chart */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Progreso mensual</h2>
        <div className="h-64 flex items-end justify-between gap-4">
          {[65, 72, 68, 78, 82, 79, 87, 85, 89, 92, 88, 90].map((height, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-slate-100 rounded-t-lg relative" style={{ height: "100%" }}>
                <div
                  className="absolute bottom-0 w-full bg-gradient-to-t from-blue-600 to-blue-500 rounded-t-lg transition-all hover-blue-700 hover-blue-600"
                  style={{ height: `${height}%` }}
                ></div>
              </div>
              <span className="text-xs text-slate-500">{i + 1}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Analyses and Quick Actions */}
      <div className="grid lg-cols-3 gap-6">
        {/* Recent Analyses */}
        <div className="lg-span-2 bg-white rounded-xl p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900">Análisis recientes</h2>
            <Link to="/dashboard/history" className="text-blue-600 hover-blue-700 text-sm font-medium">
              Ver todos
            </Link>
          </div>
          <div className="space-y-4">
            {recentAnalyses.map((analysis) => (
              <Link
                key={analysis.id}
                to={`/dashboard/results/${analysis.id}`}
                className="flex items-center justify-between p-4 rounded-lg hover-slate-50 transition-colors border border-slate-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Mic2 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">{analysis.title}</div>
                    <div className="text-sm text-slate-600 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {analysis.date}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-sm text-slate-600">Duración</div>
                    <div className="font-medium text-slate-900">{analysis.duration}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-600">Puntaje</div>
                    <div className="text-2xl font-bold text-blue-600">{analysis.score}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
          <h2 className="text-xl font-bold mb-2">Comienza ahora</h2>
          <p className="text-blue-100 mb-6">Realiza un nuevo análisis de oratoria</p>
          <Link
            to="/dashboard/new-analysis"
            className="block w-full py-4 bg-white text-blue-600 rounded-lg hover-blue-50 transition-colors font-medium text-center mb-4"
          >
            Nuevo Análisis
          </Link>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur-sm">
              <span className="text-sm">Análisis este mes</span>
              <span className="font-bold">24</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur-sm">
              <span className="text-sm">Tiempo total</span>
              <span className="font-bold">2h 34m</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur-sm">
              <span className="text-sm">Mejora promedio</span>
              <span className="font-bold">+15%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
