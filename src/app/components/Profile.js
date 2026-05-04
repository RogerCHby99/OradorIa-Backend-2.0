import { Camera, Mail, MapPin, Calendar, Award, Trophy, Target } from "lucide-react";

export function Profile() {
  const achievements = [
    { id, name: "Primer Análisis", icon, unlocked },
    { id, name: "10 Análisis", icon, unlocked },
    { id, name: "Puntaje 90+", icon, unlocked },
    { id, name: "Racha de 7 días", icon, unlocked },
  ];

  const stats = [
    { label: "Análisis totales", value: "24", color: "blue" },
    { label: "Mejor puntaje", value: "92", color: "green" },
    { label: "Racha actual", value: "5 días", color: "orange" },
    { label: "Nivel", value: "Avanzado", color: "purple" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Mi Perfil</h1>
        <p className="text-slate-600">Administra tu información y visualiza tu progreso</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl p-8 border border-slate-200">
        <div className="flex flex-col md-row gap-8 items-start">
          {/* Avatar */}
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white text-5xl font-bold">
              JP
            </div>
            <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover-blue-700 transition-colors shadow-lg">
              <Camera className="w-5 h-5" />
            </button>
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Juan Pérez</h2>
                <div className="flex flex-col gap-2 text-slate-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>juan.perez@email.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>Madrid, España</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Miembro desde Enero 2026</span>
                  </div>
                </div>
              </div>
              <button className="px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-lg hover-blue-50 transition-colors font-medium">
                Editar Perfil
              </button>
            </div>

            {/* Plan Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg border border-blue-200">
              <Award className="w-5 h-5" />
              <span className="font-medium">Plan Profesional</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-6 border border-slate-200 text-center">
            <div className={`text-3xl font-bold text-${stat.color}-600 mb-2`}>{stat.value}</div>
            <div className="text-sm text-slate-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="text-xl font-bold text-slate-900 mb-6">Logros</h3>
        <div className="grid md-cols-2 gap-4">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            return (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border-2 ${
                  achievement.unlocked
                    ? "bg-blue-50 border-blue-200"
                    : "bg-slate-50 border-slate-200 opacity-60"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      achievement.unlocked ? "bg-blue-600" : "bg-slate-300"
                    }`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{achievement.name}</div>
                    <div className="text-sm text-slate-600">
                      {achievement.unlocked ? "Desbloqueado" : "Bloqueado"}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress Level */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-blue-100 mb-1">Nivel de Progreso</div>
            <div className="text-3xl font-bold">Nivel 7 - Avanzado</div>
          </div>
          <div className="text-right">
            <div className="text-blue-100 mb-1">Próximo nivel</div>
            <div className="text-2xl font-bold">350 / 500 XP</div>
          </div>
        </div>
        <div className="w-full bg-white/20 rounded-full h-4">
          <div
            className="bg-white h-4 rounded-full transition-all"
            style={{ width: "70%" }}
          ></div>
        </div>
        <p className="text-blue-100 mt-4">¡Te faltan 150 XP para alcanzar el nivel Experto!</p>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="text-xl font-bold text-slate-900 mb-6">Actividad Reciente</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-4 pb-4 border-b border-slate-200">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            <div className="flex-1">
              <div className="font-medium text-slate-900">Completaste un análisis</div>
              <div className="text-sm text-slate-600">Hace 2 horas</div>
            </div>
            <div className="text-blue-600 font-bold">+50 XP</div>
          </div>
          <div className="flex items-center gap-4 pb-4 border-b border-slate-200">
            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
            <div className="flex-1">
              <div className="font-medium text-slate-900">Desbloqueaste un logro</div>
              <div className="text-sm text-slate-600">Hace 1 día</div>
            </div>
            <div className="text-green-600 font-bold">+100 XP</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
            <div className="flex-1">
              <div className="font-medium text-slate-900">Alcanzaste un nuevo mejor puntaje</div>
              <div className="text-sm text-slate-600">Hace 2 días</div>
            </div>
            <div className="text-purple-600 font-bold">+75 XP</div>
          </div>
        </div>
      </div>
    </div>
  );
}
