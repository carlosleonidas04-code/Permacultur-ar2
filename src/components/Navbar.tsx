import { Menu, Plus, X } from 'lucide-react';
import { useState } from 'react';

export type WorkbenchTab = 'laboratorio' | 'diagnostico' | 'rutas' | 'biblioteca' | 'red';

interface NavbarProps {
  activeTab: WorkbenchTab;
  onSelectTab: (tab: WorkbenchTab) => void;
  onOpenNewSpace: () => void;
}

const NAV_ITEMS: { id: WorkbenchTab; label: string }[] = [
  { id: 'laboratorio', label: 'Laboratorio' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'rutas', label: 'Rutas e Impacto' },
  { id: 'biblioteca', label: 'Biblioteca Viva' },
  { id: 'red', label: 'Red Territorial' }
];

export function Navbar({ activeTab, onSelectTab, onOpenNewSpace }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DDD2] bg-[#F7F5F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-3 sm:px-6 md:gap-8 md:py-3.5">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('laboratorio');
          }}
          className="font-display text-lg font-semibold tracking-tight text-[#1C211C] whitespace-nowrap shrink-0 sm:text-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5C3F]"
        >
          Permacultur-ar
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5C3F] ${
                  isActive
                    ? 'text-[#1F5C3F]'
                    : 'text-[#52584F] hover:text-[#1C211C]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-[#1F5C3F]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0 sm:gap-3">
          <button
            type="button"
            onClick={onOpenNewSpace}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1F5C3F] px-3 py-2 text-xs font-medium text-[#F7F5F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#174630] sm:px-4 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C3F]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Nuevo espacio
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D8D2C5] text-[#1C211C] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-[#E2DDD2] bg-[#FFFFFF] px-6 py-3 md:hidden"
        >
          <div className="flex flex-wrap gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(item.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap ${
                    isActive
                      ? 'bg-[#1F5C3F] text-[#F7F5F0]'
                      : 'bg-[#F2EFE8] text-[#353B34]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
