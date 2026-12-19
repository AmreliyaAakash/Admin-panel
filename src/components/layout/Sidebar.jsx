import React from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../../ui';
import { NAV_SECTIONS } from '../../data/dummy';
import { useStateContext } from '../../context/ContextProvider';

const Sidebar = () => {
  const { sidebarOpen, mobileMenuOpen, setMobileMenuOpen } = useStateContext();

  return (
    <aside
      className={cn(
        'fixed lg:sticky top-0 left-0 z-50 h-screen bg-[hsl(var(--card))] border-r border-[hsl(var(--border))] flex flex-col transition-all duration-300',
        sidebarOpen ? 'w-64' : 'w-[72px]',
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}
    >
      <div className="h-14 px-4 flex items-center justify-between border-b border-[hsl(var(--border))] shrink-0">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="h-8 w-8 rounded-lg bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] flex items-center justify-center font-bold text-sm shrink-0">
            A
          </div>
          {sidebarOpen && <span className="font-bold text-base tracking-tight truncate">Aakash</span>}
        </div>
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileMenuOpen(false)}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title}>
            {sidebarOpen && (
              <p className="px-2.5 mb-1.5 text-[11px] font-semibold tracking-wider text-[hsl(var(--muted-foreground))] uppercase">
                {section.title}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.id}
                    to={`/${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    title={item.label}
                    className={({ isActive }) =>
                      cn(
                        'w-full flex items-center gap-3 px-2.5 py-2 rounded-md text-sm font-medium transition cursor-pointer',
                        isActive
                          ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-sm'
                          : 'text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))]'
                      )
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {sidebarOpen && <span className="truncate">{item.label}</span>}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
