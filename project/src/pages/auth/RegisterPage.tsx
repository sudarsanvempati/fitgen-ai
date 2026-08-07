import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Store, ShoppingBag, ShieldCheck, ArrowRight, Check } from 'lucide-react';
import { AuthLayout } from '@/components/layouts/AuthLayout';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/utils/cn';
import type { UserRole } from '@/types';

const schema = z.object({
  fullName: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type FormData = z.infer<typeof schema>;

const roles: { id: UserRole; label: string; description: string; icon: typeof User; color: string }[] = [
  {
    id: 'customer',
    label: 'Customer',
    description: 'Get AI size recommendations',
    icon: ShoppingBag,
    color: 'primary',
  },
  {
    id: 'seller',
    label: 'Seller / Brand',
    description: 'Sell with AI size charts',
    icon: Store,
    color: 'secondary',
  },
  {
    id: 'admin',
    label: 'Admin',
    description: 'Manage the platform',
    icon: ShieldCheck,
    color: 'accent',
  },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', email: '', password: '' },
  });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 700));
    login({
      id: `u-${Date.now()}`,
      email: data.email,
      fullName: data.fullName,
      role: selectedRole,
      createdAt: new Date().toISOString(),
    });
    navigate(`/${selectedRole}`);
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start reducing returns with AI-powered fit intelligence."
      side="register"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Role selection */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
            I'm joining as a...
          </label>
          <div className="grid grid-cols-3 gap-2">
            {roles.map((role) => {
              const Icon = role.icon;
              const active = selectedRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRole(role.id)}
                  className={cn(
                    'relative rounded-xl border p-3 text-center transition-all',
                    active
                      ? 'border-primary-500 bg-primary-50 dark:border-primary-400 dark:bg-primary-500/10'
                      : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                  )}
                >
                  {active && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 text-white"
                    >
                      <Check className="h-3 w-3" />
                    </motion.div>
                  )}
                  <Icon className={cn('mx-auto h-5 w-5', active ? 'text-primary-500' : 'text-slate-400')} />
                  <p className={cn('mt-1.5 text-xs font-semibold', active ? 'text-primary-700 dark:text-primary-300' : 'text-slate-600 dark:text-slate-400')}>
                    {role.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <User className="pointer-events-none absolute left-3.5 top-[38px] h-4 w-4 text-slate-400" />
          <Input
            label="Full name"
            placeholder="Jane Doe"
            className="pl-10"
            error={errors.fullName?.message}
            {...register('fullName')}
          />
        </div>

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
            placeholder="Create a password"
            className="pl-10"
            error={errors.password?.message}
            {...register('password')}
          />
        </div>

        <label className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
          <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-slate-300 text-primary-500 focus:ring-primary-500" />
          <span>
            I agree to the{' '}
            <a href="#" className="font-medium text-primary-600 hover:underline dark:text-primary-400">Terms</a>
            {' '}and{' '}
            <a href="#" className="font-medium text-primary-600 hover:underline dark:text-primary-400">Privacy Policy</a>
          </span>
        </label>

        <Button type="submit" className="w-full" loading={isSubmitting}>
          Create account
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
