import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-slate-50 flex min-h-screen antialiased">
        {/* Sidebar Fijo (Persona 1) */}
        <Sidebar />

        {/* Contenedor Derecho (Persona 1) */}
        <div className="flex-1 ml-64 flex flex-col">
          <Header />
          
          {/* El contenido central donde la Persona 2 pondrá la tabla */}
          <main className="p-8 flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}