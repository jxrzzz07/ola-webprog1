import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';
import Button from './Button';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Articles', to: '/articles' },
  { label: 'Dashboard', to: '/dashboard' },
];

const navLinkClasses = ({ isActive }) =>
  `rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] transition ${
    isActive
      ? 'bg-zinc-900 text-zinc-50'
      : 'text-zinc-500 hover:text-zinc-900'
  }`;

const NavBar = () => {
  return (
    <header className="border-y-2 border-zinc-900 bg-zinc-100">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="MJ Lifting Club logo"
            className="h-12 w-12 rounded-full border-2 border-zinc-900 object-cover"
          />

          <div className="hidden sm:block">
            <p className="text-[10px] font-black uppercase tracking-[0.35em] text-zinc-900">
              MJ Lifting Club
            </p>
            <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-zinc-500">
              Fitness System
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3">
          <nav className="flex flex-wrap items-center gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={navLinkClasses}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden h-6 w-px bg-zinc-300 sm:block" />

          <Button
            to="/auth/signin"
            variant="primary"
            className="px-4 py-1.5 text-[9px]"
          >
            Sign In
          </Button>
        </div>
      </div>
    </header>
  );
};

export default NavBar;