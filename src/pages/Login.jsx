import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const validate = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!EMAIL_REGEX.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validate()) return;

    if (login(email, password)) {
      navigate(from, { replace: true });
    } else {
      setSubmitError('Invalid email or password. Please sign up first.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Sign In</h1>
        <form onSubmit={handleSubmit} className="auth-form">
          {submitError && (
            <div className="auth-error-banner" role="alert">
              {submitError}
            </div>
          )}
          <div className="form-group">
            <input
              type="email"
              id="login-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              className={errors.email ? 'input-error' : ''}
              autoComplete="email"
              autoFocus
            />
            <label htmlFor="login-email">Email</label>
            {errors.email && (
              <span className="field-error">{errors.email}</span>
            )}
          </div>
          <div className="form-group">
            <input
              type="password"
              id="login-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=" "
              className={errors.password ? 'input-error' : ''}
              autoComplete="current-password"
            />
            <label htmlFor="login-password">Password</label>
            {errors.password && (
              <span className="field-error">{errors.password}</span>
            )}
          </div>
          <button type="submit" className="btn-auth">
            Sign In
          </button>
        </form>
        <p className="auth-switch">
          New to Netflix?{' '}
          <Link to="/signup">Sign up now</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
