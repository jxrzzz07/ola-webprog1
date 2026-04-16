import Button from '../components/Button';
import logo from '../assets/logo.png';

function Guide07NotFoundPage() {
  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
          Guide 07
        </p>

        <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight text-zinc-900 sm:text-5xl">
          404 NOT FOUND PAGE
        </h1>

        <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg">
          Workout Routine &amp; Split
        </p>

        <div className="mt-6 border-t-2 border-zinc-900" />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Guide Preview
            </p>

            <h2 className="mt-3 text-2xl font-semibold text-zinc-900">
              This guide is still being prepared
            </h2>

            <p className="mt-4 text-sm leading-7 text-zinc-600 sm:text-base">
              The Workout Routine &amp; Split guide is not available yet. We are
              still organizing the content to make sure it is clear, useful, and
              aligned with the rest of the training guides.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/articles" variant="primary">
                Back to Articles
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
    </div>
  );
}

export default Guide07NotFoundPage;