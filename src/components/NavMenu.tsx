import { X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { routes } from '../routes';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Button } from './Button';

interface NavMenuProps {
  open: boolean;
  username: string;
  isAdmin: boolean;
  onClose: () => void;
  onLogout: () => void;
}

export function NavMenu({ open, username, isAdmin, onClose, onLogout }: NavMenuProps) {
  const { reducedMotion, setReducedMotion } = useReducedMotion();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 bg-scrim" onMouseDown={onClose} role="presentation">
      <aside aria-label="Navegación" className="absolute inset-x-0 bottom-0 rounded-t-sheet bg-surface px-gutter pb-safe pt-4 shadow-sheet animate-sheet-up" onMouseDown={(event) => event.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm text-ink-soft">{username}</span>
          <Button aria-label="Cerrar menú" variant="icon" onClick={onClose}><X aria-hidden="true" /></Button>
        </div>
        <nav className="grid gap-1">
          {routes.filter((route) => route.path !== '/login' && (!route.adminOnly || isAdmin)).map((route) => (
            <NavLink className={({ isActive }) => `flex min-h-header items-center rounded-field px-4 font-medium ${isActive ? 'border-l-4 border-accent-ink bg-sky-soft' : 'text-ink'}`} key={route.path} onClick={onClose} to={route.path}>
              {route.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-3 border-t border-line pt-3">
          <label className="flex min-h-header items-center justify-between gap-4 text-sm font-semibold" htmlFor="reduce-motion">
            Reducir animaciones
            <input checked={reducedMotion} className="min-h-tap min-w-tap accent-sky-ink" id="reduce-motion" onChange={(event) => setReducedMotion(event.target.checked)} type="checkbox" />
          </label>
          <Button className="mt-2 w-full" variant="secondary" onClick={() => void onLogout()}>Cerrar sesión</Button>
        </div>
      </aside>
    </div>
  );
}
