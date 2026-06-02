import { Link, Outlet, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import authBg from '../assets/logo.png';

const AuthLayout = () => {
  const location = useLocation();

  const isSignUp = location.pathname.includes('/auth/signup');

  return (
    <section className="min-h-screen bg-zinc-100 px-4 py-6 text-zinc-900 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[92vh] w-full max-w-[1200px] overflow-hidden rounded-[2rem] border-2 border-zinc-900 bg-white shadow-[10px_10px_0_#18181b] lg:grid-cols-2">
        {/* LEFT SIDE IMAGE PANEL */}
        <aside
          className="relative min-h-[420px] overflow-hidden lg:min-h-full"
          style={{
            backgroundImage: `url(${authBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-blue-950/60" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 via-blue-950/45 to-transparent" />

          <div className="relative z-10 flex h-full flex-col justify-between p-8 sm:p-10">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/10 px-4 py-2 backdrop-blur-sm"
              >
                <img
                  src={logo}
                  alt="Logo"
                  className="h-12 w-12 rounded-full border border-white/40 object-cover"
                />
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.35em] text-white">
                    MJ Lifting Club
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-blue-100">
                    Make it Justified
                  </p>
                </div>
              </Link>
            </div>

            <div className="max-w-md">
              <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-blue-100">
                MJ LIFTING CLUB
              </p>

              <h1 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl">
                Train Hard.
                <br />
                Make it Justified.
              </h1>

              <p className="mt-5 text-sm leading-7 text-blue-50/95 sm:text-base">
                {isSignUp
                  ? 'Create your MJ Lifting Club account and start managing your workout goals, fitness progress, and training activities in one place.'
                  : 'Access your MJ Lifting Club account and continue tracking your fitness journey, workout plans, and training progress.'}
              </p>

              <p className="mt-6 text-sm font-semibold italic text-white">
                “Train insane or remain the same”
              </p>
            </div>
          </div>
        </aside>

        {/* RIGHT SIDE FORM PANEL */}
        <main className="flex items-center justify-center bg-zinc-100 px-6 py-10 sm:px-10">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </main>
      </div>
    </section>
  );
};

export default AuthLayout;