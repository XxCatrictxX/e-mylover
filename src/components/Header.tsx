import { Heart, Menu } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './Button';
import { NavMenu } from './NavMenu';

interface HeaderProps {
  username: string;
  isAdmin: boolean;
  onLogout: () => void;
}

export function Header({ username, isAdmin, onLogout }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-header items-center justify-between border-b border-line bg-surface px-gutter pt-safe">
        <Link className="flex items-center gap-2 font-serif text-xl font-semibold text-ink no-underline" to="/">
          <Heart aria-hidden="true" className="text-accent" fill="currentColor" />
          e-mylover
        </Link>
        <div className="flex items-center gap-2">
          <span className="hidden text-sm text-ink-soft md:inline">{username}</span>
          <Button className="hidden md:inline-flex" variant="link" onClick={() => void onLogout()}>Cerrar sesión</Button>
          <Button aria-label="Abrir menú" variant="icon" onClick={() => setMenuOpen(true)}><Menu aria-hidden="true" /></Button>
        </div>
      </header>
      <NavMenu isAdmin={isAdmin} open={menuOpen} username={username} onClose={() => setMenuOpen(false)} onLogout={onLogout} />
    </>
  );
}
