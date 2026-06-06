import { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const categories = [
  { name: 'Sports', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=600&q=80' },
  { name: 'Education', image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80' },
  { name: 'Movies', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80' },
  { name: 'Music', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80' },
  { name: 'News', image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80' },
  { name: 'Others', image: 'https://images.unsplash.com/photo-1497005367839-6e852de72767?q=80&w=2067&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }
];

const Auth = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'login';
  const isLogin = mode === 'login';
  
  // Registration and Authentication states
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [favoriteContent, setFavoriteContent] = useState([]);
  
  // Password Visibility States
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [validationError, setValidationError] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const { login, register, error: authError, clearError } = useAuth();
  const navigate = useNavigate();

  const handleToggle = () => {
    clearError();
    setSearchParams({ mode: isLogin ? 'register' : 'login' });
    setValidationError('');
    setSuccessMsg('');
    setUsername('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setGender('');
    setAge('');
    setFavoriteContent([]);
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const toggleCategory = (name) => {
    if (favoriteContent.includes(name)) {
      setFavoriteContent(favoriteContent.filter((c) => c !== name));
    } else {
      setFavoriteContent([...favoriteContent, name]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');
    setSuccessMsg('');

    // Client-side validations
    if (isLogin) {
      if (!email || !password) {
        setValidationError('Please fill in all fields.');
        return;
      }
    } else {
      if (!username || !email || !password || !confirmPassword || !gender || !age) {
        setValidationError('Please fill in all fields.');
        return;
      }
      if (username.length < 3) {
        setValidationError('Username must be at least 3 characters.');
        return;
      }
      if (password.length < 6) {
        setValidationError('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setValidationError('Passwords do not match.');
        return;
      }
      const parsedAge = Number(age);
      if (isNaN(parsedAge) || parsedAge <= 0) {
        setValidationError('Please enter a valid positive age.');
        return;
      }
      if (favoriteContent.length === 0) {
        setValidationError('Please select at least one favorite category of content.');
        return;
      }
    }

    setFormLoading(true);
    try {
      if (isLogin) {
        const res = await login(email, password);
        if (res.success) {
          setSuccessMsg('Signed in successfully! Redirecting...');
          setTimeout(() => {
            navigate('/');
          }, 1500);
        } else {
          setValidationError(res.message);
        }
      } else {
        const res = await register(username, email, password, gender, Number(age), favoriteContent);
        if (res.success) {
          setSuccessMsg('Account created successfully! Redirecting...');
          setTimeout(() => {
            navigate('/');
          }, 1500);
        } else {
          setValidationError(res.message);
        }
      }
    } catch {
      setValidationError('An unexpected error occurred. Please try again.');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center px-4 py-8">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-rose-500/10 blur-[130px] pointer-events-none"></div>

      <div className={`relative w-full overflow-hidden rounded-3xl border border-white/10 bg-slate-950/40 p-8 shadow-2xl backdrop-blur-2xl transition-all duration-500 hover:border-white/15 ${
        isLogin ? 'max-w-md' : 'max-w-4xl'
      }`}>
        
        {/* Glow accent bar at the top */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500"></div>

        <div className="mb-6 text-center">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-3 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-rose-500/20 group-hover:scale-105 transition-transform">
              yt
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Pulse<span className="text-rose-500">Tube</span>
            </span>
          </Link>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {isLogin ? 'Sign in to access your library and history' : 'Fill in your details and choose your content preferences'}
          </p>
        </div>

        {/* Form Notifications */}
        {(validationError || authError) && (
          <div className="mb-5 animate-fadeIn rounded-2xl border border-red-500/20 bg-red-950/30 p-3.5 text-sm text-red-300 text-left">
            <div className="flex gap-2.5">
              <svg className="h-5 w-5 flex-shrink-0 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{validationError || authError}</span>
            </div>
          </div>
        )}

        {successMsg && (
          <div className="mb-5 animate-fadeIn rounded-2xl border border-emerald-500/20 bg-emerald-950/30 p-3.5 text-sm text-emerald-300 text-left">
            <div className="flex gap-2.5">
              <svg className="h-5 w-5 flex-shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{successMsg}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {isLogin ? (
            /* Single Column Login Layout */
            <div className="space-y-4 animate-fadeIn text-left">
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Username or Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <input
                    id="email"
                    type="text"
                    placeholder="user@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/50 py-3.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none ring-offset-slate-950 transition hover:border-white/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/50 py-3.5 pl-11 pr-12 text-sm text-white placeholder-slate-500 outline-none ring-offset-slate-950 transition hover:border-white/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition outline-none"
                  >
                    {showPassword ? (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Widescreen Two Column Register Layout */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn text-left">
              {/* Left Column: Profile details */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="username" className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Username
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <input
                      id="username"
                      type="text"
                      placeholder="pulse_user"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/50 py-3.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none ring-offset-slate-950 transition hover:border-white/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/50 py-3.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none ring-offset-slate-950 transition hover:border-white/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="gender" className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Gender
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </div>
                      <select
                        id="gender"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full rounded-2xl border border-white/10 bg-slate-900/50 py-3.5 pl-11 pr-10 text-sm text-white placeholder-slate-500 outline-none appearance-none cursor-pointer transition hover:border-white/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                      >
                        <option value="" disabled className="bg-slate-950">Select</option>
                        <option value="Male" className="bg-slate-950">Male</option>
                        <option value="Female" className="bg-slate-950">Female</option>
                        <option value="Other" className="bg-slate-950">Other</option>
                      </select>
                      <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-slate-400">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="age" className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Age
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <input
                        id="age"
                        type="number"
                        min="1"
                        placeholder="Years"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full rounded-2xl border border-white/10 bg-slate-900/50 py-3.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none ring-offset-slate-950 transition hover:border-white/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/50 py-3.5 pl-11 pr-12 text-sm text-white placeholder-slate-500 outline-none ring-offset-slate-950 transition hover:border-white/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition outline-none"
                    >
                      {showPassword ? (
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                        </svg>
                      ) : (
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="confirmPassword" className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/50 py-3.5 pl-11 pr-12 text-sm text-white placeholder-slate-500 outline-none ring-offset-slate-950 transition hover:border-white/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition outline-none"
                    >
                      {showConfirmPassword ? (
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                        </svg>
                      ) : (
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Preferences choosing */}
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-3">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                    Favorite Content Categories
                    <span className="text-[10px] text-slate-500 font-medium block normal-case mt-0.5 tracking-normal">
                      (Select at least one category to customize your library suggestions)
                    </span>
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {categories.map((cat) => {
                      const isSelected = favoriteContent.includes(cat.name);
                      return (
                        <button
                          key={cat.name}
                          type="button"
                          onClick={() => toggleCategory(cat.name)}
                          className={`group relative aspect-[4/3] overflow-hidden rounded-2xl border text-left transition-all duration-300 ${
                            isSelected
                              ? 'border-rose-500 ring-2 ring-rose-500/30 scale-[1.02] shadow-lg shadow-rose-500/10'
                              : 'border-white/10 hover:border-white/20 hover:scale-[1.01]'
                          }`}
                        >
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {/* Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-black/10"></div>
                          
                          {/* Selection Checkbox Badge */}
                          {isSelected && (
                            <div className="absolute top-2.5 right-2.5 flex h-5.5 w-5.5 items-center justify-center rounded-full bg-rose-500 text-white shadow shadow-rose-500/30 z-10">
                              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          )}

                          {/* Frosted Glass Bottom Title Banner */}
                          <div className="absolute bottom-0 left-0 right-0 bg-slate-950/70 border-t border-white/5 backdrop-blur-md px-2 py-1.5 flex items-center justify-between z-10">
                            <span className="text-[10px] font-bold tracking-widest text-white uppercase truncate">{cat.name}</span>
                            <span className={`text-[8px] font-bold uppercase tracking-wider text-rose-400 transition-opacity duration-200 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                              {isSelected ? 'Selected' : 'Choose'}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={formLoading}
            className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 outline-none ring-offset-slate-950 transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {formLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="h-4.5 w-4.5 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                <span>Please wait...</span>
              </div>
            ) : (
              <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
            )}
          </button>
        </form>

        <div className="mt-5 text-center text-sm text-slate-400">
          <span>{isLogin ? "Don't have an account?" : 'Already have an account?'} </span>
          <button
            onClick={handleToggle}
            className="font-semibold text-rose-400 hover:text-rose-300 hover:underline outline-none"
          >
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
