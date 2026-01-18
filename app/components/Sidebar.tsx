import { LayoutDashboard, Package, Wrench, FileText, Settings, LogOut } from 'lucide-react';

export default function Sidebar() {
  const menu = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20}/> },
    { name: 'Activos', icon: <Package size={20}/> },
    { name: 'Mantenimiento', icon: <Wrench size={20}/> },
    { name: 'Reportes', icon: <FileText size={20}/> },
    { name: 'Configuración', icon: <Settings size={20}/>, active: true },
  ];

  return (
    <aside className="w-64 bg-[#0B2545] h-screen fixed left-0 top-0 flex flex-col text-white">
      {/* Logo superior similar al de la imagen */}
      <div className="p-10 flex justify-center">
        <div className="w-12 h-12 bg-white/10 rounded-xl border border-white/20 flex items-center justify-center font-bold text-xl text-white">
          A1
        </div>
      </div>

      {/* Navegación lateral */}
      <nav className="flex-1 px-4 space-y-2">
        {menu.map((item) => (
          <div 
            key={item.name} 
            className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all ${
              item.active 
              ? 'bg-white text-[#0B2545] font-bold shadow-lg' 
              : 'text-gray-400 hover:bg-white/10'
            }`}
          >
            {item.icon}
            <span className="text-sm">{item.name}</span>
          </div>
        ))}
      </nav>

      {/* Botón Cerrar Sesión inferior */}
      <div className="p-6 border-t border-white/5">
        <button className="flex items-center gap-4 text-gray-400 hover:text-white w-full transition-colors">
          <LogOut size={20} />
          <span className="text-sm font-medium">Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
}