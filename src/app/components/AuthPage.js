import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mic2, Mail, Lock, User, Chrome } from "lucide-react";

export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
            <Mic2 className="w-7 h-7 text-blue-600" />
          </div>
          <span className="text-3xl font-bold text-white">OradorIA</span>
        </Link>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Tabs */}
          <div className="flex gap-2 mb-8 bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 rounded-lg font-medium transition-all ${
                isLogin
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-600 hover-slate-900"
              }`}
            >
              Iniciar sesión
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 rounded-lg font-medium transition-all ${
                !isLogin
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-600 hover-slate-900"
              }`}
            >
              Registrarse
            </button>
          </div>

          {/* Login Form */}
          {isLogin ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Correo electrónico
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus-none focus-2 focus-blue-600 focus-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus-none focus-2 focus-blue-600 focus-transparent"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus-2 focus-blue-600"
                  />
                  <span className="text-sm text-slate-600">Recordarme</span>
                </label>
                <a href="#" className="text-sm text-blue-600 hover-blue-700">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover-blue-700 transition-colors font-medium"
              >
                Iniciar sesión
              </button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-slate-500">O continuar con</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="w-full py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover-slate-50 transition-colors font-medium flex items-center justify-center gap-2"
              >
                <Chrome className="w-5 h-5" />
                Google
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Nombre completo
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Juan Pérez"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus-none focus-2 focus-blue-600 focus-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Correo electrónico
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus-none focus-2 focus-blue-600 focus-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus-none focus-2 focus-blue-600 focus-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Confirmar contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus-none focus-2 focus-blue-600 focus-transparent"
                    required
                  />
                </div>
              </div>

              <label className="flex items-start gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus-2 focus-blue-600 mt-1"
                  required
                />
                <span className="text-sm text-slate-600">
                  Acepto los{" "}
                  <a href="#" className="text-blue-600 hover-blue-700">
                    términos y condiciones
                  </a>{" "}
                  y la{" "}
                  <a href="#" className="text-blue-600 hover-blue-700">
                    política de privacidad
                  </a>
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover-blue-700 transition-colors font-medium"
              >
                Crear cuenta
              </button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-slate-500">O continuar con</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="w-full py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover-slate-50 transition-colors font-medium flex items-center justify-center gap-2"
              >
                <Chrome className="w-5 h-5" />
                Google
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-white/80 mt-6 text-sm">
          <Link to="/" className="hover-white">
            ← Volver al inicio
          </Link>
        </p>
      </div>
    </div>
  );
}
