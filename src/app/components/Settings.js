import { Bell, Lock, Globe, Palette, CreditCard, Shield, HelpCircle } from "lucide-react";

export function Settings() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Configuración</h1>
        <p className="text-slate-600">Personaliza tu experiencia en OradorIA</p>
      </div>

      {/* Account Settings */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-blue-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Cuenta</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <div className="font-medium text-slate-900">Correo electrónico</div>
              <div className="text-sm text-slate-600">juan.perez@email.com</div>
            </div>
            <button className="px-4 py-2 text-blue-600 hover-blue-700 font-medium">
              Cambiar
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <div className="font-medium text-slate-900">Contraseña</div>
              <div className="text-sm text-slate-600">••••••••</div>
            </div>
            <button className="px-4 py-2 text-blue-600 hover-blue-700 font-medium">
              Cambiar
            </button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <Bell className="w-5 h-5 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Notificaciones</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <div className="font-medium text-slate-900">Notificaciones por correo</div>
              <div className="text-sm text-slate-600">Recibe actualizaciones por email</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-slate-300 peer-focus-none peer-focus-4 peer-focus-blue-300 rounded-full peer peer-checked-x-full rtl-checked:-translate-x-full peer-checked-white after-[''] after after-[2px] after-[2px] after-white after-slate-300 after after-full after-5 after-5 after-all peer-checked-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <div className="font-medium text-slate-900">Recordatorios de práctica</div>
              <div className="text-sm text-slate-600">Te recordaremos practicar regularmente</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-slate-300 peer-focus-none peer-focus-4 peer-focus-blue-300 rounded-full peer peer-checked-x-full rtl-checked:-translate-x-full peer-checked-white after-[''] after after-[2px] after-[2px] after-white after-slate-300 after after-full after-5 after-5 after-all peer-checked-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <div className="font-medium text-slate-900">Reportes semanales</div>
              <div className="text-sm text-slate-600">Resumen de tu progreso semanal</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-300 peer-focus-none peer-focus-4 peer-focus-blue-300 rounded-full peer peer-checked-x-full rtl-checked:-translate-x-full peer-checked-white after-[''] after after-[2px] after-[2px] after-white after-slate-300 after after-full after-5 after-5 after-all peer-checked-blue-600"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Palette className="w-5 h-5 text-purple-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Preferencias</h2>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-lg">
            <label className="block font-medium text-slate-900 mb-2">Idioma</label>
            <select className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus-none focus-2 focus-blue-600 focus-transparent">
              <option>Español</option>
              <option>English</option>
              <option>Français</option>
              <option>Deutsch</option>
            </select>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg">
            <label className="block font-medium text-slate-900 mb-2">Tema</label>
            <div className="flex gap-4">
              <button className="flex-1 px-4 py-3 bg-white border-2 border-blue-600 text-blue-600 rounded-lg font-medium">
                Claro
              </button>
              <button className="flex-1 px-4 py-3 bg-slate-200 border-2 border-slate-300 text-slate-700 rounded-lg font-medium hover-slate-300">
                Oscuro
              </button>
              <button className="flex-1 px-4 py-3 bg-slate-200 border-2 border-slate-300 text-slate-700 rounded-lg font-medium hover-slate-300">
                Auto
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <div className="font-medium text-slate-900">Zona horaria</div>
              <div className="text-sm text-slate-600">GMT+1 (Madrid)</div>
            </div>
            <button className="px-4 py-2 text-blue-600 hover-blue-700 font-medium">
              Cambiar
            </button>
          </div>
        </div>
      </div>

      {/* Subscription */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-yellow-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Suscripción</h2>
        </div>

        <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm text-blue-700 mb-1">Plan actual</div>
              <div className="text-2xl font-bold text-slate-900">Profesional</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-blue-700 mb-1">Precio</div>
              <div className="text-2xl font-bold text-slate-900">$29/mes</div>
            </div>
          </div>
          <div className="text-sm text-slate-700 mb-4">
            Tu suscripción se renueva el 15 de junio, 2026
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover-blue-700 transition-colors font-medium">
              Gestionar Plan
            </button>
            <button className="px-4 py-2 border-2 border-slate-300 text-slate-700 rounded-lg hover-slate-50 transition-colors font-medium">
              Ver Facturación
            </button>
          </div>
        </div>
      </div>

      {/* Privacy & Security */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
            <Lock className="w-5 h-5 text-red-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Privacidad y Seguridad</h2>
        </div>

        <div className="space-y-3">
          <button className="w-full text-left px-4 py-3 bg-slate-50 rounded-lg hover-slate-100 transition-colors">
            <div className="font-medium text-slate-900">Descargar mis datos</div>
            <div className="text-sm text-slate-600">Obtén una copia de toda tu información</div>
          </button>

          <button className="w-full text-left px-4 py-3 bg-slate-50 rounded-lg hover-slate-100 transition-colors">
            <div className="font-medium text-slate-900">Eliminar cuenta</div>
            <div className="text-sm text-slate-600">Eliminar permanentemente tu cuenta</div>
          </button>
        </div>
      </div>

      {/* Help */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-slate-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Ayuda y Soporte</h2>
        </div>

        <div className="space-y-3">
          <button className="w-full text-left px-4 py-3 bg-slate-50 rounded-lg hover-slate-100 transition-colors">
            <div className="font-medium text-slate-900">Centro de ayuda</div>
          </button>

          <button className="w-full text-left px-4 py-3 bg-slate-50 rounded-lg hover-slate-100 transition-colors">
            <div className="font-medium text-slate-900">Contactar soporte</div>
          </button>

          <button className="w-full text-left px-4 py-3 bg-slate-50 rounded-lg hover-slate-100 transition-colors">
            <div className="font-medium text-slate-900">Términos y condiciones</div>
          </button>

          <button className="w-full text-left px-4 py-3 bg-slate-50 rounded-lg hover-slate-100 transition-colors">
            <div className="font-medium text-slate-900">Política de privacidad</div>
          </button>
        </div>
      </div>
    </div>
  );
}
