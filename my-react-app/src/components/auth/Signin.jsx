import React, { useState } from 'react';
import { Eye, EyeOff, LogIn, Building2, Sparkles, Shield, CheckCircle } from 'lucide-react';
import ImageWithFallback from '../common/ImageWithFallback';
import logo from '../../assets/logo.png';

const SignIn = ({ onLogin }) => {
  const [instituteName, setInstituteName] = useState('MIT Pune — School of Engineering');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!instituteName.trim()) {
      setError('Please enter your institute name');
      return;
    }
    
    if (!password) {
      setError('Please enter your password');
      return;
    }

    setIsLoading(true);
    
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      if (onLogin) {
        onLogin();
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#F5F3FF] via-[#EDE9FE] to-[#DDD6FE] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#7C3AED]/10 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#A78BFA]/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#C4B5FD]/5 rounded-full blur-2xl" />
        
        {/* Decorative dots */}
        <div className="absolute top-20 right-20 w-2 h-2 bg-[#7C3AED]/30 rounded-full" />
        <div className="absolute bottom-32 left-20 w-3 h-3 bg-[#7C3AED]/20 rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-[#A78BFA]/40 rounded-full" />
      </div>

      {/* Glassmorphism Card */}
      <div className="relative w-full max-w-md">
        <div className="bg-white/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 sm:p-10 transition-all duration-300 hover:shadow-[0_20px_60px_-15px_rgba(124,58,237,0.3)]">
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#7C3AED]/20 via-[#A78BFA]/20 to-[#7C3AED]/20 rounded-3xl blur-xl -z-10" />
          
          {/* Header with decorative line */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#7C3AED]/30" />
            <Sparkles size={16} className="text-[#7C3AED]" />
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#7C3AED]/30" />
          </div>
          
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <div className="relative group">
              <div className="absolute -inset-4 bg-[#7C3AED]/10 rounded-full blur-xl group-hover:bg-[#7C3AED]/20 transition-all duration-500" />
              <div className="absolute -inset-8 bg-gradient-to-r from-[#7C3AED]/5 via-[#A78BFA]/5 to-[#7C3AED]/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50 group-hover:border-[#7C3AED]/30 transition-all duration-300 group-hover:scale-105">
                <ImageWithFallback 
                  src={logo} 
                  alt="WYN READY"
                  className="w-20 h-20 object-contain"
                  fallbackClassName="bg-purple-100 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#1E1B4B] to-[#4C1D95] bg-clip-text text-transparent">
              WYN READY
            </h1>
            <p className="text-xs text-[#6D28D9]/60 mt-1 font-medium">Admin Portal Sign In</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Institute Name */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider mb-1.5">
                <Building2 size={14} />
                Institute Name
              </label>
              <div className={`relative transition-all duration-300 ${
                isFocused ? 'scale-[1.01]' : ''
              }`}>
                <input
                  type="text"
                  value={instituteName}
                  onChange={(e) => setInstituteName(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="Enter your institute name"
                  className="w-full bg-white/70 backdrop-blur-sm border-2 rounded-xl px-4 py-3.5 text-sm transition-all duration-300 text-[#1E1B4B] placeholder:text-[#6D28D9]/40 pr-4
                    focus:outline-none focus:ring-4 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED] hover:border-[#7C3AED]/50
                    border-[rgba(109,40,217,0.15)]"
                  disabled={isLoading}
                />
                {instituteName && !isLoading && (
                  <CheckCircle size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500" />
                )}
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#6D28D9] uppercase tracking-wider mb-1.5">
                <Shield size={14} />
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-white/70 backdrop-blur-sm border-2 border-[rgba(109,40,217,0.15)] rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-4 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED] hover:border-[#7C3AED]/50 transition-all duration-300 text-[#1E1B4B] placeholder:text-[#6D28D9]/40 pr-12"
                  disabled={isLoading}
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6D28D9]/60 hover:text-[#7C3AED] transition-all duration-300 hover:scale-110"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className={`w-4 h-4 rounded border-2 transition-all duration-300 flex items-center justify-center ${
                  rememberMe 
                    ? 'bg-[#7C3AED] border-[#7C3AED]' 
                    : 'border-[rgba(109,40,217,0.3)] group-hover:border-[#7C3AED]'
                }`}>
                  {rememberMe && <CheckCircle size={10} className="text-white" />}
                </div>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="hidden"
                />
                <span className="text-xs text-[#6D28D9]/70 group-hover:text-[#6D28D9] transition-colors cursor-pointer">
                  Remember me
                </span>
              </label>
              <button
                type="button"
                className="text-xs text-[#7C3AED] font-semibold hover:text-[#6D28D9] transition-colors hover:underline"
              >
                Forgot password?
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50/90 backdrop-blur-sm border border-red-200 rounded-xl px-4 py-3 animate-slide-down">
                <p className="text-xs text-red-600 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full inline-block" />
                  {error}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-semibold text-sm transition-all duration-300 relative overflow-hidden group ${
                isLoading
                  ? 'bg-[#7C3AED]/60 cursor-not-allowed'
                  : 'bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:from-[#6D28D9] hover:to-[#4C1D95] hover:shadow-lg hover:shadow-purple-200/50 transform hover:scale-[1.02] active:scale-[0.98]'
              } text-white`}
            >
              {/* Shine effect */}
              {!isLoading && (
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              )}
              
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn size={18} />
                  Sign In
                </>
              )}
            </button>

            {/* Footer */}
            <div className="text-center pt-2">
              <p className="text-[10px] text-[#6D28D9]/40 flex items-center justify-center gap-2">
                <Shield size={10} />
                Secure &bull; Encrypted &bull; Protected
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignIn;