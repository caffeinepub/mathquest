import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useGetUserProgress } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { useTheme } from 'next-themes';
import { LogOut, Moon, Sun, User, CreditCard } from 'lucide-react';
import { tierFeatures } from '../utils/mathUtils';
import { useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';

export function SettingsPage() {
  const { data: userProgress } = useGetUserProgress();
  const { clear, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await clear();
      queryClient.clear();
      toast.success('Logged out successfully');
      navigate({ to: '/' });
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  const currentTier = userProgress?.subscriptionTier;
  const tierInfo = currentTier ? tierFeatures[currentTier] : null;

  return (
    <div className="min-h-screen bg-background pb-16">
      <header className="bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-display font-bold">Settings</h1>
          <p className="text-primary-foreground/90 mt-1">Manage your account and preferences</p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-3xl space-y-6">
        {/* Account Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              <CardTitle className="font-display">Account</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-muted-foreground">Principal ID</Label>
              <p className="text-sm font-mono mt-1 break-all">
                {identity?.getPrincipal().toString() || 'Not logged in'}
              </p>
            </div>
            {userProgress && (
              <div>
                <Label className="text-muted-foreground">Learning Goals</Label>
                {userProgress.learningGoals.length > 0 ? (
                  <ul className="mt-1 space-y-1">
                    {userProgress.learningGoals.map((goal, idx) => (
                      <li key={idx} className="text-sm flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {goal}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">No goals set</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Subscription */}
        {tierInfo && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-secondary" />
                <CardTitle className="font-display">Subscription</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-muted-foreground">Current Plan</Label>
                <p className="text-lg font-semibold mt-1">{tierInfo.name}</p>
                <p className="text-sm text-muted-foreground">{tierInfo.price}</p>
              </div>
              <Button onClick={() => navigate({ to: '/subscription' })} variant="outline">
                Manage Subscription
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display">Appearance</CardTitle>
            <CardDescription>Customize how MathQuest looks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === 'dark' ? (
                  <Moon className="h-5 w-5 text-primary" />
                ) : (
                  <Sun className="h-5 w-5 text-primary" />
                )}
                <div>
                  <Label>Dark Mode</Label>
                  <p className="text-sm text-muted-foreground">
                    Use dark theme for easier reading at night
                  </p>
                </div>
              </div>
              <Switch
                checked={theme === 'dark'}
                onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
              />
            </div>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display">Account Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={handleLogout} variant="destructive" className="w-full">
              <LogOut className="mr-2 h-4 w-4" />
              Log Out
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
