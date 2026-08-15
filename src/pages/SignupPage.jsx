import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="animate-fade-in min-h-[80vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 no-underline mb-3">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">B</span>
            </div>
            <span className="text-2xl font-bold text-neutral-900 tracking-tight">
              Bachelor<span className="text-primary-600">Hub</span>
            </span>
          </Link>
          <p className="text-sm text-neutral-500 m-0">Create your account to get started.</p>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-200 shadow-card p-6 sm:p-8">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-neutral-700 mb-1.5 block" htmlFor="signup-name">Full Name</label>
              <input type="text" id="signup-name" placeholder="Enter your full name" className="w-full px-4 py-3 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300 transition" />
            </div>

            <div>
              <label className="text-sm font-medium text-neutral-700 mb-1.5 block" htmlFor="signup-email">Email</label>
              <input type="email" id="signup-email" placeholder="Enter your email" className="w-full px-4 py-3 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300 transition" />
            </div>

            <div>
              <label className="text-sm font-medium text-neutral-700 mb-1.5 block" htmlFor="signup-phone">Phone</label>
              <input type="tel" id="signup-phone" placeholder="+91 XXXXX XXXXX" className="w-full px-4 py-3 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300 transition" />
            </div>

            <div>
              <label className="text-sm font-medium text-neutral-700 mb-1.5 block" htmlFor="signup-password">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="signup-password"
                  placeholder="Create a password"
                  className="w-full px-4 py-3 pr-12 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-400 border-0 bg-transparent cursor-pointer"
                  aria-label="Toggle password"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-neutral-700 mb-1.5 block" htmlFor="signup-city">City</label>
              <select id="signup-city" className="w-full px-4 py-3 text-sm rounded-xl bg-neutral-50 border border-neutral-200 outline-none appearance-none text-neutral-600 cursor-pointer focus:ring-2 focus:ring-primary-200">
                <option>Select your city</option>
                <option>Indore</option>
                <option>Bhopal</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-neutral-700 mb-1.5 block">I am a</label>
              <div className="flex gap-2">
                {['Student', 'Working Professional', 'Other'].map((type) => (
                  <button key={type} className="flex-1 py-2.5 rounded-xl text-sm font-medium border border-neutral-200 bg-white text-neutral-600 hover:bg-primary-50 hover:text-primary-700 hover:border-primary-200 transition cursor-pointer">
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <button className="w-full py-3 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition border-0 cursor-pointer mt-2">
              Create Account
            </button>

            <div className="relative flex items-center justify-center my-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-200" />
              </div>
              <span className="relative bg-white px-3 text-xs text-neutral-400">or</span>
            </div>

            <button className="w-full py-3 bg-white border border-neutral-200 rounded-xl text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition cursor-pointer flex items-center justify-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Sign up with Google
            </button>
          </div>

          <p className="text-sm text-center text-neutral-500 mt-5 m-0">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 font-medium no-underline hover:text-primary-700">Log in</Link>
          </p>
        </div>

        <p className="text-xs text-neutral-400 text-center mt-4 m-0">This is a demo — no real account will be created.</p>
      </div>
    </div>
  );
}
