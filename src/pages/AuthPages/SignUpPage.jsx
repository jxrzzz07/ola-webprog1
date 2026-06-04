import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import { createUser } from '../../services/UserService';

const inputClasses =
  'mt-2 w-full rounded-xl border-2 border-zinc-900 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-200';

const emptyForm = {
  firstName: '',
  lastName: '',
  age: '',
  gender: 'male',
  contactNumber: '',
  email: '',
  username: '',
  password: '',
  address: '',
};

const SignUpPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (event) => {
    setForm((current) => ({
      ...current,
      [field]: event.target.value,
    }));

    setError('');
    setSuccess('');
  };

  const validate = () => {
    if (form.username.includes(' ')) {
      return 'Username must not contain spaces.';
    }

    if (form.password.length < 8) {
      return 'Password must be at least 8 characters.';
    }

    if (!/^\d{11}$/.test(form.contactNumber)) {
      return 'Contact number must be exactly 11 digits.';
    }

    if (!/^\d+$/.test(form.age)) {
      return 'Age must be a number only.';
    }

    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      await createUser({
        ...form,
        role: 'editor',
        isActive: true,
      });

      setSuccess('Account created successfully. You may now log in.');
      setForm(emptyForm);

      setTimeout(() => {
        navigate('/auth/signin');
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed.');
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
          Sign Up
        </h1>

        <p className="mt-3 text-sm leading-6 text-zinc-600">
          Create your MJ Lifting Club account. New signups are saved to MongoDB.
        </p>
      </div>

      {error && (
        <div className="mt-5 rounded-xl border-2 border-red-500 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="mt-5 rounded-xl border-2 border-green-600 bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-700">
              First Name
            </label>

            <input
              type="text"
              value={form.firstName}
              onChange={handleChange('firstName')}
              className={inputClasses}
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-700">
              Last Name
            </label>

            <input
              type="text"
              value={form.lastName}
              onChange={handleChange('lastName')}
              className={inputClasses}
              required
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-700">
              Age
            </label>

            <input
              type="text"
              value={form.age}
              onChange={handleChange('age')}
              className={inputClasses}
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-700">
              Gender
            </label>

            <select
              value={form.gender}
              onChange={handleChange('gender')}
              className={inputClasses}
              required
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-700">
            Contact Number
          </label>

          <input
            type="text"
            value={form.contactNumber}
            onChange={handleChange('contactNumber')}
            className={inputClasses}
            placeholder="11 digits"
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-700">
            Email Address
          </label>

          <input
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            className={inputClasses}
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-700">
            Username
          </label>

          <input
            type="text"
            value={form.username}
            onChange={handleChange('username')}
            className={inputClasses}
            required
          />

          <p className="mt-2 text-[11px] text-zinc-500">
            Username must not contain spaces.
          </p>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-700">
            Password
          </label>

          <input
            type="password"
            value={form.password}
            onChange={handleChange('password')}
            className={inputClasses}
            required
          />

          <p className="mt-2 text-[11px] text-zinc-500">
            Password must be at least 8 characters.
          </p>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-700">
            Address
          </label>

          <input
            type="text"
            value={form.address}
            onChange={handleChange('address')}
            className={inputClasses}
            required
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full rounded-xl py-3 text-[11px]"
          disabled={loading}
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-zinc-600">
        Already have an account?{' '}
        <Link
          to="/auth/signin"
          className="font-bold text-blue-700 transition hover:text-blue-900"
        >
          Log In
        </Link>
      </p>
    </div>
  );
};

export default SignUpPage;