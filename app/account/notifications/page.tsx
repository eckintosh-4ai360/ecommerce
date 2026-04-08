'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/auth-store';
import { AccountLayout } from '@/components/account-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, Mail, Package, Heart, User } from 'lucide-react';

interface NotificationPreference {
  id: string;
  label: string;
  description: string;
  email: boolean;
  sms: boolean;
  pushNotification: boolean;
  icon: React.ReactNode;
}

export default function NotificationsPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const [preferences, setPreferences] = useState<NotificationPreference[]>([
    {
      id: 'orders',
      label: 'Order Updates',
      description: 'Get notified when your order is confirmed, shipped, or delivered',
      email: true,
      sms: true,
      pushNotification: true,
      icon: <Package className="h-5 w-5" />,
    },
    {
      id: 'wishlist',
      label: 'Wishlist Items',
      description: 'Receive alerts when wishlist items go on sale',
      email: true,
      sms: false,
      pushNotification: true,
      icon: <Heart className="h-5 w-5" />,
    },
    {
      id: 'promotions',
      label: 'Promotions & Offers',
      description: 'Get exclusive deals, new collections, and special promotions',
      email: true,
      sms: false,
      pushNotification: false,
      icon: <Mail className="h-5 w-5" />,
    },
    {
      id: 'account',
      label: 'Account Changes',
      description: 'Security alerts and account activity notifications',
      email: true,
      sms: true,
      pushNotification: true,
      icon: <User className="h-5 w-5" />,
    },
  ]);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) return null;

  const handleToggle = (
    id: string,
    channel: 'email' | 'sms' | 'pushNotification'
  ) => {
    setPreferences((prev) =>
      prev.map((pref) =>
        pref.id === id
          ? { ...pref, [channel]: !pref[channel] }
          : pref
      )
    );
    setIsSaved(false);
  };

  const handleSave = async () => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <AccountLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
            <p className="mt-2 text-muted-foreground">
              Manage how you receive notifications from Eckintosh.
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
            <CardDescription>
              Choose how you want to be notified about orders, promotions, and account updates.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {preferences.map((pref) => (
              <div key={pref.id} className="border-b border-border pb-6 last:border-0 last:pb-0">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    {pref.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{pref.label}</h3>
                    <p className="text-sm text-muted-foreground">{pref.description}</p>
                  </div>
                </div>

                <div className="grid gap-4 pl-14 sm:grid-cols-3">
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={pref.email}
                      onChange={() => handleToggle(pref.id, 'email')}
                      className="h-4 w-4 rounded border-border cursor-pointer"
                    />
                    <span className="text-sm text-foreground">Email</span>
                  </label>

                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={pref.sms}
                      onChange={() => handleToggle(pref.id, 'sms')}
                      className="h-4 w-4 rounded border-border cursor-pointer"
                    />
                    <span className="text-sm text-foreground">SMS</span>
                  </label>

                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={pref.pushNotification}
                      onChange={() => handleToggle(pref.id, 'pushNotification')}
                      className="h-4 w-4 rounded border-border cursor-pointer"
                    />
                    <span className="text-sm text-foreground">Push</span>
                  </label>
                </div>
              </div>
            ))}

            <div className="flex gap-4 pt-6">
              <Button onClick={handleSave} className="min-w-32">
                Save Preferences
              </Button>
              {isSaved && (
                <p className="flex items-center text-sm text-green-600">
                  ✓ Preferences saved successfully
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Unsubscribe</CardTitle>
            <CardDescription>
              Unsubscribe from all marketing emails with one click.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline">
              <Bell className="mr-2 h-4 w-4" />
              Unsubscribe from All Emails
            </Button>
          </CardContent>
        </Card>
      </div>
    </AccountLayout>
  );
}
