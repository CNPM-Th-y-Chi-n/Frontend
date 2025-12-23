import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Chrome, User, ShieldCheck, ChefHat } from 'lucide-react';
import { useNavigate } from "react-router-dom";



type UserRole = 'user' | 'admin' | 'staff';

export function LoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('user');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login submitted:', { email, password, rememberMe, role: selectedRole });
    // Handle login logic here
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`);
    // Handle social login logic here
  };

  const roles = [
    { id: 'user' as UserRole, label: 'User', icon: User, color: 'from-indigo-500 to-purple-600' },
    { id: 'admin' as UserRole, label: 'Admin', icon: ShieldCheck, color: 'from-red-500 to-pink-600' },
    { id: 'staff' as UserRole, label: 'Restaurant Staff', icon: ChefHat, color: 'from-green-500 to-emerald-600' },
  ];

  const currentRole = roles.find(role => role.id === selectedRole)!;
  const RoleIcon = currentRole.icon;

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
      {/* Header */}
      <div className="text-center mb-6">
        <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${currentRole.color} rounded-2xl mb-4 transition-all duration-300`}>
          <RoleIcon className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-gray-900 mb-2">Welcome Back</h1>
        <p className="text-gray-600">Sign in as {currentRole.label.toLowerCase()}</p>
      </div>

      {/* Role Selector */}
      <div className="grid grid-cols-3 gap-2 mb-6 p-1 bg-gray-100 rounded-lg">
        {roles.map((role) => {
          const Icon = role.icon;
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setSelectedRole(role.id)}
              className={`flex flex-col items-center gap-1 py-3 px-2 rounded-md transition-all ${
                selectedRole === role.id
                  ? 'bg-white shadow-md'
                  : 'hover:bg-gray-50'
              }`}
            >
              <Icon className={`w-5 h-5 ${selectedRole === role.id ? 'text-gray-900' : 'text-gray-500'}`} />
              <span className={`text-xs ${selectedRole === role.id ? 'text-gray-900' : 'text-gray-600'}`}>
                {role.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Social Login Buttons - Only for regular users */}
      {selectedRole === 'user' && (
        <>
          <button
            type="button"
            onClick={() => handleSocialLogin('Google')}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors mb-6"
          >
            <Chrome className="w-5 h-5 text-gray-700" />
            <span className="text-sm text-gray-700">Continue with Google</span>
          </button>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with email</span>
            </div>
          </div>
        </>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email Input */}
        <div>
          <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>

        {/* Password Input */}
        <div>
          <label htmlFor="password" className="block text-sm text-gray-700 mb-2">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-400 hover:text-gray-600" />
              ) : (
                <Eye className="w-5 h-5 text-gray-400 hover:text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            />
            <label htmlFor="remember-me" className="ml-2 text-sm text-gray-700">
              Remember me
            </label>
          </div>
          <button
            type="button"
            onClick={() => navigate("/forgot-password")}
            className="text-sm text-indigo-600 hover:text-indigo-700"
          >
            Forgot password?
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={`w-full bg-gradient-to-r ${currentRole.color} text-white py-3 rounded-lg hover:shadow-xl transition-all shadow-lg`}
        >
          Sign In as {currentRole.label}
        </button>
      </form>

      {/* Sign Up Link - Only for regular users */}
      {selectedRole === 'user' && (
        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{' '}
          <button
            onClick={() => navigate("/signup")}
            className="text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Sign up
          </button>
        </p>
      )}
    </div>
  );
}