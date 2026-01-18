import { Search, Bell, CircleUser } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-20 bg-white/80 backdrop-blur-md flex items-center justify-between px-10 sticky top-0 z-10 border-b border-gray-100">
      {/* Título dinámico solicitado */}
      <h2 className="text-xl font-bold text-gray-800">
        Configuración <span className="text-gray-300 mx-2 font-light">/</span> <span className="text-gray-500 font-normal">Categorías</span>
      </h2>

      <div className="flex items-center gap-6">
        {/* Barra de búsqueda redondeada color #F0FDFA */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input 
            className="bg-[#F0FDFA] pl-10 pr-4 py-2 rounded-xl outline-none w-72 text-sm border border-transparent focus:border-blue-400" 
            placeholder="Buscar" 
          />
        </div>
        
        {/* Iconos de notificación y usuario */}
        <div className="flex gap-4 text-gray-400 items-center">
          <div className="p-2 hover:bg-gray-100 rounded-full cursor-pointer transition-colors">
            <Bell size={22} />
          </div>
          <div className="p-1 hover:bg-gray-100 rounded-full cursor-pointer transition-colors border border-gray-100">
            <CircleUser size={28} />
          </div>
        </div>
      </div>
    </header>
  );
}