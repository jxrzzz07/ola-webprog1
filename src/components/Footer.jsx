import fbLogo from '../assets/fb.png';
import igLogo from '../assets/ig.png';

const Footer = () => {
  return (
    <footer className="border-y-2 border-zinc-900 bg-zinc-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        
        {/* Left side */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-600">
            MJ Lifting Club
          </p>
          <p className="mt-2 max-w-md text-sm leading-6 text-zinc-600">
            Train with purpose. Stay consistent. Make it Justified.
          </p>
        </div>

        {/* Right side (Socials) */}
        <div className="flex flex-col gap-3">
          
          {/* Facebook */}
          <a
            href="#"
            className="flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900"
          >
            <img src={fbLogo} alt="Facebook" className="h-5 w-5" />
            <span>Mark Joriz</span>
          </a>

          {/* Instagram */}
          <a
            href="#"
            className="flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900"
          > 
            <img src={igLogo} alt="Instagram" className="h-5 w-5" />
            <span>jxrzzz</span>
          </a>

        </div>
      </div>
    </footer>
  );
};

export default Footer;