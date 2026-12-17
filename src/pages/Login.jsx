import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight
} from 'lucide-react';

import { loginUser } from '../services/api';

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert('Please enter your email and password.');
      return;
    }

    try {
      setLoading(true);

      const data = await loginUser({
        email: formData.email,
        password: formData.password
      });

      localStorage.setItem('skillspring_token', data.token);
      localStorage.setItem('skillspring_user', JSON.stringify(data.user));

      alert('Login successful! Welcome to SkillSpring.');

      navigate('/dashboard');

    } catch (error) {
      alert(error.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-left">

        <div className="login-brand">
          <div className="brand-icon">
            <GraduationCap size={30} />
          </div>
          <h2>SkillSpring</h2>
        </div>

        <div className="login-welcome">
          <h1>
            Unlock Your Potential.
            <br />
            Build Your Future.
          </h1>

          <p>
            Discover your strengths, develop new skills,
            and move closer to your dream career.
          </p>
        </div>

        <div className="login-decoration">
          <div className="decoration-circle circle-one"></div>
          <div className="decoration-circle circle-two"></div>
          <div className="decoration-circle circle-three"></div>
        </div>

        <div className="login-tagline">
          Learn. Grow. Achieve.
        </div>

      </div>

      <div className="login-right">

        <div className="login-form-wrapper">

          <div className="form-heading">
            <h2>Welcome Back!</h2>
            <p>Sign in to continue your learning journey.</p>
          </div>

          <form onSubmit={handleLogin}>

            <div className="form-group">
              <label>Email Address</label>

              <div className="input-wrapper">
                <Mail size={19} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>

              <div className="input-wrapper">
                <Lock size={19} />

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#forgot-password">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
              {!loading && <ArrowRight size={19} />}
            </button>

          </form>

          <div className="signup-link">
            Don't have an account?

            <Link to="/register">
              Create Account
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;