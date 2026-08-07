import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { AuthLayout } from '@/components/layouts/AuthLayout';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';
import { mockUsers } from '@/services/mockData';
import type { UserRole } from '@/types';

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type FormData = z.infer<typeof schema>;

const demoAccounts: { role: UserRole; email: string; label: string; color: string }[] = [
  { role: 'admin', email: 'admin@fitgen.ai', label: 'Admin', color: 'accent' },
  { role: 'seller', email: 'seller@fitgen.ai', label: 'Seller', color: 'secondary' },
  { role: 'customer', email: 'customer@fitgen.ai', label: 'Customer', color: 'primary' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: FormData) => {
    setError('');
    await new Promise((r) => setTimeout(r, 600));
    const user = mockUsers.find((u) => u.email === data.email);
    if (!user) {
      setError('No account found with that email. Try a demo account below.');
      return;
    }
    login(user);
    navigate(`/${user.role}`);
  };

  const fillDemo = (email: string) => {
    setValue('email', email);
    setValue('password', 'demo1234');
    setError('');
  };

  return (
    <AuthLayout
      title="Sign in to your account"
      subtitle="Welcome back. Let's find your perfect fit."
      side="login"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-error-200 bg-error-50 p-3 dark:border-error-500/30 dark:bg-error-500/10">
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-error-500" />
            <p className="text-sm text-error-600 dark:text-error-400">{error}</p>
          </div>
        )}

        <div className="relative">
          <Mail className="pointer-events-none absolute left-3.5 top-[38px] h-4 w-4 text-slate-400" />
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            className="pl-10"
            error={errors.email?.message}
            {...register('email')}
          />
        </div>

        <div className="relative">
          <Lock className="pointer-events-none absolute left-3.5 top-[38px] h-4 w-4 text-slate-400" />
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            className="pl-10"
            error={errors.password?.message}
            {...register('password')}
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-primary-500 focus:ring-primary-500" />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" className="w-full" loading={isSubmitting}>
          Sign in
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      {/* Demo accounts */}
      <div className="mt-8">
        <div className="relative flex items-center">
          <div className="flex-1 border-t border-slate-200 dark:border-slate-800" />
          <span className="px-3 text-xs text-slate-400">Quick demo access</span>
          <div className="flex-1 border-t border-slate-200 dark:border-slate-800" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {demoAccounts.map((acc) => (
            <button
              key={acc.role}
              onClick={() => fillDemo(acc.email)}
              className={`rounded-xl border border-slate-200 bg-white p-3 text-center transition-all hover:border-primary-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-primary-500/50`}
            >
              <span className={`badge badge-${acc.color} mb-1.5`}>{acc.label}</span>
              <p className="text-2xs text-slate-400">One-click fill</p>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
        Don't have an account?{' '}
        <Link to="/register" className="font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400">
          Sign up free
        </Link>
      </p>
    </AuthLayout>
  );
}
