import { useState } from "react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login details:", formData);
    alert("Login form submitted! Connect your backend to authenticate users.");
  };

  return (
    <section className="login-section" id="login">
      <div className="login-wrapper">

        <div className="login-welcome">
          <span className="login-tag">WELCOME BACK</span>

          <h1>
            Your Perfect <span>Stay</span> Starts Here.
          </h1>

          <p>
            Sign in to your IZA Resorts account and enjoy a seamless
            experience. Discover luxury, comfort, and unforgettable
            moments with every visit.
          </p>

          <div className="login-highlights">
            <div>
              <span>✦</span>
              Exclusive Offers
            </div>
            <div>
              <span>✦</span>
              Easy Reservations
            </div>
            <div>
              <span>✦</span>
              Personalized Experience
            </div>
          </div>
        </div>

        <div className="login-card">
          <div className="login-card-heading">
            <span className="login-icon">✦</span>
            <h2>Welcome Back!</h2>
            <p>Login to continue your journey.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="login-input-group">
              <label htmlFor="login-email">Email Address</label>
              <input
                type="email"
                id="login-email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="login-input-group">
              <label htmlFor="login-password">Password</label>

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  id="login-password"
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
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                />
                Remember Me
              </label>

              <a href="/forgot-password">Forgot Password?</a>
            </div>

            <button type="submit" className="login-submit">
              Login to Your Account <span>→</span>
            </button>
          </form>

          <div className="login-divider">
            <span>OR</span>
          </div>

          <p className="login-register">
            Don't have an account?
            <a href="/register"> Create Account</a>
          </p>

          <div className="login-security">
            <span>🔒</span> Your information is kept secure.
          </div>
        </div>

      </div>
    </section>
  );
};

export default Login;