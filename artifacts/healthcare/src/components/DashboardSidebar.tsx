import { Link, useLocation } from 'wouter';
import { Calendar, Clock, User, LogOut, Settings } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function DashboardSidebar() {
  const [location] = useLocation();
  const { user, logout } = useAppContext();

  const navItems = [
    { id: 'appointments', label: 'My Appointments', icon: Calendar, href: '/dashboard' },
    { id: 'history', label: 'History', icon: Clock, href: '/dashboard?tab=history' },
    { id: 'profile', label: 'Profile', icon: User, href: '/dashboard?tab=profile' },
    { id: 'settings', label: 'Settings', icon: Settings, href: '/dashboard?tab=settings' },
  ];

  const currentTab = new URLSearchParams(window.location.search).get('tab') || 'appointments';

  return (
    <Card className="h-full bg-card border-border sticky top-24">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="flex flex-col items-center mb-8 pt-4">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4 border border-primary/20">
            <User className="w-10 h-10 text-primary" />
          </div>
          <h3 className="font-semibold text-lg">{user?.name || 'Patient'}</h3>
          <p className="text-sm text-muted-foreground">{user?.email || 'patient@example.com'}</p>
        </div>

        <div className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = currentTab === item.id || (item.id === 'appointments' && !window.location.search.includes('tab'));
            return (
              <Link key={item.id} href={item.href}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className="w-full justify-start gap-3 h-12"
                  data-testid={`sidebar-nav-${item.id}`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <Button 
            variant="destructive" 
            className="w-full justify-start gap-3 h-12" 
            onClick={logout}
            data-testid="sidebar-logout"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
