import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignIn() {
  const { signin } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!EMAIL_PATTERN.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!form.password) next.password = 'Password is required.';
    else if (form.password.length < 6) next.password = 'Password must be at least 6 characters.';
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await signin(form);
      // On success the user becomes logged in and GuestRoute redirects to "/".
    } catch (err) {
      setErrors({ form: err.message });
      setSubmitting(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <h1>Create account</h1>

      {errors.form && <p className="form-error" role="alert">{errors.form}</p>}

      <label className="form-field">
        Name
        <input name="name" value={form.name} onChange={handleChange} autoComplete="name" />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </label>

      <label className="form-field">
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </label>

      <label className="form-field">
        Password
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          autoComplete="new-password"
        />
        {errors.password && <span className="field-error">{errors.password}</span>}
      </label>

      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? 'Creating account...' : 'Sign in'}
      </button>

      <p className="form-footnote">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </form>
  );
}
