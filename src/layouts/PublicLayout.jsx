import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import ThemeToggle from '@/components/ThemeToggle';
import ApperIcon from '@/components/ApperIcon';
import { cn } from '@/lib/utils';

const links = [
  { to: '/about', label: 'About' },
  { to: '/ecosystem', label: 'Ecosystem' },
  { to: '/tokenomics', label: 'Tokenomics' },
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/security', label: 'Security' },
  { to: '/community', label: 'Community' },
];

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-5 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5" onClick={() => setMenuOpen(false)}>
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <ApperIcon name="Network" size={20} />
            </span>
            <span className="font-heading text-2xl font-bold tracking-wide">NEXORA</span>
          </Link>
          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => cn(
                  'rounded-lg px-3 py-2 text-sm font-semibold transition-colors',
                  isActive ? 'bg-accent text-foreground' : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-3">
            <ThemeToggle />
            <Link to="/community" className="hidden rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:inline-flex">
              Join the community
            </Link>
            <button type="button" className="inline-flex size-10 items-center justify-center rounded-lg border border-border lg:hidden" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
              <ApperIcon name={menuOpen ? 'X' : 'Menu'} size={20} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-border bg-background px-4 py-3 lg:hidden" aria-label="Mobile navigation">
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {links.map((item) => (
                <NavLink key={item.to} to={item.to} onClick={() => setMenuOpen(false)} className={({ isActive }) => cn('rounded-lg px-3 py-3 text-sm font-semibold', isActive ? 'bg-accent text-foreground' : 'text-muted-foreground hover:bg-accent')}>
                  {item.label}
                </NavLink>
              ))}
              <Link to="/community" onClick={() => setMenuOpen(false)} className="mt-2 rounded-lg bg-primary px-3 py-3 text-center text-sm font-bold text-primary-foreground">Join the community</Link>
            </div>
          </nav>
        )}
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <Link to="/" className="font-heading text-2xl font-bold tracking-wide">NEXORA<span className="text-highlight">.</span></Link>
            <p className="mt-1 text-sm text-muted-foreground">Build together. Grow together.</p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {links.map((item) => <Link key={item.to} to={item.to} className="transition-colors hover:text-foreground">{item.label}</Link>)}
          </div>
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} NEXORA. Independent community project.</p>
        </div>
      </footer>
    </div>
  );
}
