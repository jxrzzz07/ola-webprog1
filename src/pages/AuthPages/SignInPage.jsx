import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import { loginUser } from '../../services/UserService';

const inputClasses =
  'mt-2 w-full rounded-xl border-2 border-zinc-900 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-200';

const SignInPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field) => (event) => {
    setForm((current) => ({
      ...current,
      [field]: event.target.value,
    }));

    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError('');

      const { data } = await loginUser(form);

localStorage.setItem('token', data.token);
localStorage.setItem('user', JSON.stringify(data.user));

if (data.user.role === 'viewer') {
  navigate('/articles');
} else {
  navigate('/dashboard');
}
    } catch (err) {
  console.error('LOGIN ERROR:', err);

  setError(
    err.response?.data?.message ||
      err.message ||
      'Login failed. Please check if the backend server is running.'
  );
} finally {
  setLoading(false);
}
  };

  return (
    <div className="rounded-[1rem] border-2 border-zinc-900 bg-white p-7 shadow-[8px_8px_0_#18181b] sm:p-8">
      <Link
        to="/"
        className="inline-flex items-center rounded-lg border-2 border-zinc-900 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-700 transition hover:bg-zinc-900 hover:text-white"
      >
        ← Back Home
      </Link>

      <div className="mt-6">
        <h1 className="text-4xl font-black tracking-tight text-zinc-900">
          Log In
        </h1>

        <p className="mt-3 text-sm leading-6 text-zinc-600">
          Access your MJ Lifting Club account and continue managing your dashboard.
        </p>
      </div>

      {error && (
        <div className="mt-5 rounded-xl border-2 border-red-500 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
          {error}
        </div>
      )}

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
            value={form.email}
            onChange={handleChange('email')}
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
            value={form.password}
            onChange={handleChange('password')}
            className={inputClasses}
            required
          />

          <p className="mt-2 text-[11px] leading-5 text-zinc-500">
            Test accounts: admin@example.com, editor@example.com, viewer@example.com
          </p>
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full rounded-xl py-3 text-[11px]"
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Log In'}
        </Button>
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