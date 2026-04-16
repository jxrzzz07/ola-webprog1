import Button from '../components/Button';
import logo from '../assets/logo.png';

function NotFoundPage() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
      <section className="bg-zinc-0 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="mt-3 max-w-2xl text-6xl font-extrabold leading-tight text-zinc-900 sm:text-5xl">
            404 Not Found Page
          </h1>

          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight text-zinc-900 sm:text-5xl">
            MJLC Merch
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg">
            Coming Soon
          </p>

          <div className="mt-8 border-t-2 border-zinc-900" />

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                Merch Preview
              </p>

              <h2 className="mt-3 text-2xl font-semibold text-zinc-900">
                New drops are on the way
              </h2>

              <p className="mt-4 text-sm leading-7 text-zinc-600 sm:text-base">
                We are preparing official MJLC merch that matches the brand and
                the community. This section is not available yet, but it will be
                launched soon.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/about">
                  Back to About
                </Button>
              </div>
            </div>

            <div className="rounded-3xl border-2 border-dashed border-zinc-300 bg-zinc-100 p-4">
              
                <div className="flex min-h-[260px] items-center justify-center rounded-[1.25rem] overflow-hidden">
                  <img
                  src={logo}
                  alt="MJLC Merch"
                  className="w-full h-full object-cover"
                  />
                 </div>
              
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default NotFoundPage;