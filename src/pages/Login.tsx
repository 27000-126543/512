import { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Microscope, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuthStore } from '@/store/useAuthStore';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuthStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/workspace';

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const success = await login(username, password);
      if (success) { navigate(from, { replace: true }); }
      else { setError('用户名或密码错误'); }
    } catch { setError('登录失败，请稍后重试'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 p-4">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-20 left-20 w-72 h-72 bg-secondary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }} />
      <div className="relative w-full max-w-md animate-fade-in">
        <div className="bg-white rounded-2xl shadow-card-lg p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center shadow-glow-primary mb-4">
              <Microscope className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">\u79d1\u7814\u4eea\u5668\u5171\u4eab\u9884\u7ea6\u5e73\u53f0</h1>
            <p className="text-sm text-gray-500 mt-2">\u5927\u578b\u79d1\u7814\u4eea\u5668\u5f00\u653e\u5171\u4eab\u4e0e\u667a\u80fd\u9884\u7ea6\u7ba1\u7406</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">\u7528\u6237\u540d</label>
              <Input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="\u8bf7\u8f93\u5165\u7528\u6237\u540d" disabled={loading} className="h-11" autoComplete="username" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">\u5bc6\u7801</label>
              <div className="relative">
                <Input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="\u8bf7\u8f93\u5165\u5bc6\u7801" disabled={loading} className="h-11 pr-10" autoComplete="current-password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors" tabIndex={-1}>
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
            {error && (<div className="bg-danger-50 border border-danger-200 text-danger-700 text-sm rounded-lg px-3 py-2 animate-fade-in">{error}</div>)}
            <Button type="submit" size="lg" loading={loading} className="w-full h-11">{loading ? '\u767b\u5f55\u4e2d...' : '\u767b\u5f55'}</Button>
          </form>
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center mb-3">\u6d4b\u8bd5\u8d26\u53f7</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-gray-50 rounded-lg p-2"><p className="font-medium text-gray-700">\u7ba1\u7406\u5458</p><p className="text-gray-500">admin / 123456</p></div>
              <div className="bg-gray-50 rounded-lg p-2"><p className="font-medium text-gray-700">\u8bbe\u5907\u7ba1\u7406</p><p className="text-gray-500">manager / 123456</p></div>
              <div className="bg-gray-50 rounded-lg p-2"><p className="font-medium text-gray-700">\u7814\u7a76\u4eba\u5458</p><p className="text-gray-500">researcher / 123456</p></div>
              <div className="bg-gray-50 rounded-lg p-2"><p className="font-medium text-gray-700">\u6280\u672f\u5458</p><p className="text-gray-500">technician / 123456</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
