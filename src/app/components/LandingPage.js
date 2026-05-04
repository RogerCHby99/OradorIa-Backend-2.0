import { Link } from "react-router-dom";
import { Mic2, TrendingUp, Award, BarChart3, CheckCircle, Star } from "lucide-react";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Navbar */}
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
              <Mic2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              OradorIA
            </span>
          </div>

          <div className="hidden md items-center gap-8">
            <a href="#inicio" className="text-slate-700 hover-blue-600 transition-colors">Inicio</a>
            <a href="#caracteristicas" className="text-slate-700 hover-blue-600 transition-colors">Características</a>
            <a href="#beneficios" className="text-slate-700 hover-blue-600 transition-colors">Beneficios</a>
            <a href="#precios" className="text-slate-700 hover-blue-600 transition-colors">Precios</a>
            <a href="#contacto" className="text-slate-700 hover-blue-600 transition-colors">Contacto</a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/auth"
              className="px-4 py-2 text-blue-600 hover-blue-700 transition-colors"
            >
              Iniciar sesión
            </Link>
            <Link
              to="/auth"
              className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover-blue-700 transition-colors shadow-sm"
            >
              Registrarse
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="max-w-7xl mx-auto px-6 py-20 md-28">
        <div className="grid md-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full mb-6">
              <Award className="w-4 h-4" />
              <span className="text-sm font-medium">Powered by AI</span>
            </div>
            <h1 className="text-5xl md-6xl font-bold text-slate-900 mb-6 leading-tight">
              Mejora tu Oratoria con Inteligencia Artificial
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Analiza tu voz, detecta muletillas y perfecciona tus habilidades de comunicación con IA.
            </p>
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl hover-blue-700 transition-all shadow-lg hover-xl text-lg font-medium"
            >
              Comenzar Gratis
              <TrendingUp className="w-5 h-5" />
            </Link>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-8 shadow-2xl">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Mic2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white/80 text-sm">Analizando en tiempo real...</div>
                    <div className="text-white font-medium">Tu discurso</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white/80 text-sm">Fluidez</span>
                      <span className="text-white font-medium">92%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-green-400 h-2 rounded-full" style={{width: '92%'}}></div>
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white/80 text-sm">Claridad</span>
                      <span className="text-white font-medium">88%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-blue-400 h-2 rounded-full" style={{width: '88%'}}></div>
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white/80 text-sm">Confianza</span>
                      <span className="text-white font-medium">85%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-purple-400 h-2 rounded-full" style={{width: '85%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Características */}
      <section id="caracteristicas" className="max-w-7xl mx-auto px-6 py-20 bg-white rounded-3xl shadow-sm">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Características principales</h2>
          <p className="text-xl text-slate-600">Todo lo que necesitas para convertirte en un mejor orador</p>
        </div>

        <div className="grid md-cols-3 gap-8">
          <div className="p-8 bg-slate-50 rounded-2xl hover-lg transition-shadow">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Mic2 className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Análisis en tiempo real</h3>
            <p className="text-slate-600 leading-relaxed">
              Graba tu voz y recibe análisis instantáneo de tu desempeño con inteligencia artificial avanzada.
            </p>
          </div>

          <div className="p-8 bg-slate-50 rounded-2xl hover-lg transition-shadow">
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <BarChart3 className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Métricas detalladas</h3>
            <p className="text-slate-600 leading-relaxed">
              Obtén datos precisos sobre velocidad, claridad, muletillas y nivel de confianza en cada discurso.
            </p>
          </div>

          <div className="p-8 bg-slate-50 rounded-2xl hover-lg transition-shadow">
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="w-7 h-7 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Seguimiento de progreso</h3>
            <p className="text-slate-600 leading-relaxed">
              Visualiza tu evolución a lo largo del tiempo y recibe recomendaciones personalizadas para mejorar.
            </p>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section id="beneficios" className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">¿Por qué OradorIA?</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Retroalimentación instantánea</h4>
                  <p className="text-slate-600">No esperes semanas de entrenamiento, mejora desde tu primer análisis</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Practica cuando quieras</h4>
                  <p className="text-slate-600">Disponible 24/7, sin necesidad de instructores o horarios fijos</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Análisis basado en IA</h4>
                  <p className="text-slate-600">Tecnología de vanguardia que detecta patrones que el oído humano podría pasar por alto</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Datos objetivos</h4>
                  <p className="text-slate-600">Métricas cuantificables para rastrear tu mejora de forma precisa</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-700">Total de análisis</span>
                <span className="text-3xl font-bold text-blue-600">847</span>
              </div>
              <div className="text-sm text-green-600">+23% este mes</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-700">Muletillas reducidas</span>
                <span className="text-3xl font-bold text-green-600">-67%</span>
              </div>
              <div className="text-sm text-green-600">Desde tu primer análisis</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Lo que dicen nuestros usuarios</h2>
          <p className="text-xl text-slate-600">Miles de personas ya mejoraron su oratoria</p>
        </div>

        <div className="grid md-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-slate-700 mb-6 leading-relaxed">
              "OradorIA transformó completamente mi forma de hablar en público. Las métricas me ayudaron a identificar y eliminar mis muletillas."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                MC
              </div>
              <div>
                <div className="font-semibold text-slate-900">María Castro</div>
                <div className="text-sm text-slate-600">CEO, TechStart</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-slate-700 mb-6 leading-relaxed">
              "Como profesor, necesitaba mejorar mi dicción. En dos meses, mi claridad aumentó un 40%. Increíble herramienta."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center text-white font-bold">
                JL
              </div>
              <div>
                <div className="font-semibold text-slate-900">Jorge López</div>
                <div className="text-sm text-slate-600">Profesor Universitario</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-slate-700 mb-6 leading-relaxed">
              "Preparé mi presentación de tesis con OradorIA. Las recomendaciones de IA fueron precisas y muy útiles. ¡Aprobé con honores!"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-full flex items-center justify-center text-white font-bold">
                AR
              </div>
              <div>
                <div className="font-semibold text-slate-900">Ana Rodríguez</div>
                <div className="text-sm text-slate-600">Estudiante de Maestría</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Precios */}
      <section id="precios" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Planes para todos</h2>
          <p className="text-xl text-slate-600">Elige el plan que mejor se adapte a tus necesidades</p>
        </div>

        <div className="grid md-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <div className="text-slate-600 font-medium mb-2">Gratuito</div>
            <div className="text-5xl font-bold text-slate-900 mb-6">$0</div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-600" />
                5 análisis por mes
              </li>
              <li className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Métricas básicas
              </li>
              <li className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Historial limitado
              </li>
            </ul>
            <Link
              to="/auth"
              className="block text-center w-full px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover-blue-50 transition-colors font-medium"
            >
              Comenzar gratis
            </Link>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-2xl shadow-xl relative">
            <div className="absolute top-0 right-8 bg-green-500 text-white px-4 py-1 rounded-b-lg text-sm font-medium">
              Recomendado
            </div>
            <div className="text-blue-100 font-medium mb-2">Profesional</div>
            <div className="text-5xl font-bold text-white mb-1">$29</div>
            <div className="text-blue-100 mb-6">/ mes</div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-white">
                <CheckCircle className="w-5 h-5 text-green-300" />
                Análisis ilimitados
              </li>
              <li className="flex items-center gap-2 text-white">
                <CheckCircle className="w-5 h-5 text-green-300" />
                Todas las métricas
              </li>
              <li className="flex items-center gap-2 text-white">
                <CheckCircle className="w-5 h-5 text-green-300" />
                Historial completo
              </li>
              <li className="flex items-center gap-2 text-white">
                <CheckCircle className="w-5 h-5 text-green-300" />
                Reportes PDF
              </li>
              <li className="flex items-center gap-2 text-white">
                <CheckCircle className="w-5 h-5 text-green-300" />
                Soporte prioritario
              </li>
            </ul>
            <Link
              to="/auth"
              className="block text-center w-full px-6 py-3 bg-white text-blue-600 rounded-lg hover-blue-50 transition-colors font-medium"
            >
              Elegir plan
            </Link>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <div className="text-slate-600 font-medium mb-2">Empresarial</div>
            <div className="text-5xl font-bold text-slate-900 mb-6">$99</div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Todo lo de Profesional
              </li>
              <li className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Hasta 20 usuarios
              </li>
              <li className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Dashboard de equipo
              </li>
              <li className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-600" />
                API access
              </li>
              <li className="flex items-center gap-2 text-slate-700">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Soporte dedicado
              </li>
            </ul>
            <Link
              to="/auth"
              className="block text-center w-full px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover-blue-50 transition-colors font-medium"
            >
              Contactar ventas
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="bg-slate-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                  <Mic2 className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">OradorIA</span>
              </div>
              <p className="text-slate-400">
                Mejora tu oratoria con inteligencia artificial
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Producto</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover-white transition-colors">Características</a></li>
                <li><a href="#" className="hover-white transition-colors">Precios</a></li>
                <li><a href="#" className="hover-white transition-colors">API</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover-white transition-colors">Sobre nosotros</a></li>
                <li><a href="#" className="hover-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover-white transition-colors">Carreras</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover-white transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover-white transition-colors">Términos</a></li>
                <li><a href="#" className="hover-white transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-400">
            <p>© 2026 OradorIA. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
