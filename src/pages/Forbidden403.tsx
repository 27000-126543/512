import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Shield, ArrowLeft, Home } from 'lucide-react';

export default function Forbidden403() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="text-center animate-fade-in">
        <div className="inline-flex h-24 w-24 items-center justify-center rounded-2xl bg-danger-100 mb-6">
          <Shield className="h-12 w-12 text-danger-600" />
        </div>
        <h1 className="text-6xl font-bold text-gray-900 mb-2">403</h1>
        <p className="text-xl font-medium text-gray-700 mb-2">访问被拒绝</p>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          抱歉，您没有权限访问此页面。请联系管理员获取相应权限，或返回首页。
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="outline"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate(-1)}
          >
            返回上一页
          </Button>
          <Button
            leftIcon={<Home className="h-4 w-4" />}
            onClick={() => navigate('/dashboard')}
          >
            返回首页
          </Button>
        </div>
      </div>
    </div>
  );
}
