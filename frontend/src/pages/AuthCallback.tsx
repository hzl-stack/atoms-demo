import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createClient } from '@metagptx/web-sdk';
import { Loader2 } from 'lucide-react';

const client = createClient();

export default function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuth = async () => {
      try {
        await client.auth.login();
        // Redirect to projects page after successful login
        navigate('/projects');
      } catch (error) {
        console.error('Authentication failed:', error);
        navigate('/');
      }
    };

    handleAuth();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="text-center">
        <Loader2 className="h-12 w-12 animate-spin text-blue-500 mx-auto mb-4" />
        <p className="text-slate-300 text-lg">正在登录...</p>
      </div>
    </div>
  );
}