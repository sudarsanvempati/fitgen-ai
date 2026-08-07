import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Calendar, Ruler, Save, LogOut, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useAuthStore } from '@/store/authStore';
import { formatDate } from '@/utils/format';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const { user, bodyProfile, updateBodyProfile, logout } = useAuthStore();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.fullName ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [body, setBody] = useState(
    bodyProfile || { height: 175, weight: 72, chest: 98, waist: 82, hip: 100, inseam: 80, shoulder: 44 }
  );
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateBodyProfile(body);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div>
      <PageHeader title="Profile" description="Manage your account and body measurements" />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Account info */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="flex flex-col items-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 text-2xl font-bold text-white">
                {user?.fullName?.[0] ?? 'U'}
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">{user?.fullName}</h3>
              <p className="text-sm text-slate-500">{user?.email}</p>
              <Badge variant="primary" className="mt-2 capitalize">{user?.role}</Badge>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
                <Calendar className="h-3.5 w-3.5" />
                Joined {formatDate(user?.createdAt ?? new Date())}
              </div>
              <Button variant="ghost" className="mt-6 w-full" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                Sign out
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Editable fields */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal info */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary-500" />
                <CardTitle>Personal Information</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} />
                <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </CardContent>
          </Card>

          {/* Body measurements */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Ruler className="h-5 w-5 text-secondary-500" />
                <CardTitle>Body Measurements</CardTitle>
                <Badge variant="secondary" className="ml-auto">
                  <Sparkles className="h-3 w-3" />
                  Powers AI recommendations
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Input label="Height (cm)" type="number" value={body.height} onChange={(e) => setBody({ ...body, height: +e.target.value })} />
                <Input label="Weight (kg)" type="number" value={body.weight} onChange={(e) => setBody({ ...body, weight: +e.target.value })} />
                <Input label="Chest (cm)" type="number" value={body.chest} onChange={(e) => setBody({ ...body, chest: +e.target.value })} />
                <Input label="Waist (cm)" type="number" value={body.waist} onChange={(e) => setBody({ ...body, waist: +e.target.value })} />
                <Input label="Hip (cm)" type="number" value={body.hip ?? 0} onChange={(e) => setBody({ ...body, hip: +e.target.value })} />
                <Input label="Inseam (cm)" type="number" value={body.inseam ?? 0} onChange={(e) => setBody({ ...body, inseam: +e.target.value })} />
                <Input label="Shoulder (cm)" type="number" value={body.shoulder ?? 0} onChange={(e) => setBody({ ...body, shoulder: +e.target.value })} />
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Button onClick={handleSave}>
                  <Save className="h-4 w-4" />
                  Save measurements
                </Button>
                {saved && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-sm font-medium text-success-600 dark:text-success-400"
                  >
                    Saved successfully
                  </motion.span>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
