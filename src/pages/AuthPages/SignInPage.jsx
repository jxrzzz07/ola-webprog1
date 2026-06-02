import { Link } from 'react-router-dom';
import Button from '../../components/Button';

const inputClasses =
  'mt-2 w-full rounded-xl border-2 border-zinc-900 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-200';

const SignInPage = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="rounded-[2rem] border-2 border-zinc-900 bg-white p-7 shadow-[8px_8px_0_#18181b] sm:p-8">
      <Link
        to="/"
        className="inline-flex items-center rounded-full border-2 border-zinc-900 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-700 transition hover:bg-zinc-900 hover:text-white"
      >
        ← Back Home
      </Link>

      <div className="mt-6">
        <h1 className="text-4xl font-black tracking-tight text-zinc-900">
          Log In
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-600">
          Access your MJ Lifting Club account and continue tracking your fitness journey, workout plans, and training progress.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label
            htmlFor="signin-email"
            className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-700"
          >
            Email Address
          </label>
          <input
            id="signin-email"
            type="email"
            placeholder="Enter email address"
            autoComplete="email"
            className={inputClasses}
            required
          />
        </div>

        <div>
          <label
            htmlFor="signin-password"
            className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-700"
          >
            Password
          </label>
          <input
            id="signin-password"
            type="password"
            placeholder="Enter password"
            autoComplete="current-password"
            className={inputClasses}
            required
          />
          <p className="mt-2 text-[11px] leading-5 text-zinc-500">
            It must be a combination of minimum 8 letters, numbers, and symbols.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 text-sm">
          <label className="flex items-center gap-2 text-zinc-600">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-zinc-400 accent-zinc-900"
            />
            Remember me
          </label>

          <button
            type="button"
            className="font-semibold text-blue-700 transition hover:text-blue-900"
          >
            Forgot Password?
          </button>
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full rounded-xl py-3 text-[11px]"
        >
          Log In
        </Button>

        <div className="grid gap-3 sm:grid-cols-2">
          <Button
            type="button"
            variant="secondary"
            className="w-full rounded-xl py-3 text-[11px]"
          >
            Log in with Google
          </Button>

          <Button
            type="button"
            variant="secondary"
            className="w-full rounded-xl py-3 text-[11px]"
          >
            Log in with Apple
          </Button>
        </div>
      </form>

      <p className="mt-8 text-center text-sm text-zinc-600">
        No account yet?{' '}
        <Link
          to="/auth/signup"
          className="font-bold text-blue-700 transition hover:text-blue-900"
        >
          Sign Up
        </Link>
      </p>
    </div>
  );
};

export default SignInPage;