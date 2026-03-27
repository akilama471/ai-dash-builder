import React from 'react';
import { Settings as SettingsIcon, User, Shield, Bell, Palette, Database } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/enhanced-card';
import { Button } from '@/components/ui/enhanced-button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const Settings: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">
          Configure your dashboard preferences and security settings
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Account Settings */}
        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Account Settings
            </CardTitle>
            <CardDescription>
              Manage your account information and preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div>
                  <Label className="text-sm font-medium">Email Notifications</Label>
                  <p className="text-xs text-muted-foreground">Receive email updates</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div>
                  <Label className="text-sm font-medium">Auto-save Settings</Label>
                  <p className="text-xs text-muted-foreground">Automatically save changes</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div>
                  <Label className="text-sm font-medium">Profile Visibility</Label>
                  <p className="text-xs text-muted-foreground">Show profile to others</p>
                </div>
                <Switch />
              </div>
            </div>

            <Button variant="premium" className="w-full">
              Save Account Settings
            </Button>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Security & Privacy
            </CardTitle>
            <CardDescription>
              Configure security features and privacy controls
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div>
                  <Label className="text-sm font-medium">Two-Factor Authentication</Label>
                  <p className="text-xs text-muted-foreground">Enhanced account security</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div>
                  <Label className="text-sm font-medium">Login Alerts</Label>
                  <p className="text-xs text-muted-foreground">Notify on new logins</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div>
                  <Label className="text-sm font-medium">Auto-logout</Label>
                  <p className="text-xs text-muted-foreground">Auto-logout after inactivity</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>

            <Button variant="premium" className="w-full">
              Update Security Settings
            </Button>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
            <CardDescription>
              Configure how you receive notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div>
                  <Label className="text-sm font-medium">File Upload Notifications</Label>
                  <p className="text-xs text-muted-foreground">Notify when files are uploaded</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div>
                  <Label className="text-sm font-medium">Security Alerts</Label>
                  <p className="text-xs text-muted-foreground">Important security notifications</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div>
                  <Label className="text-sm font-medium">System Maintenance</Label>
                  <p className="text-xs text-muted-foreground">Maintenance and updates</p>
                </div>
                <Switch />
              </div>
            </div>

            <Button variant="premium" className="w-full">
              Save Notification Settings
            </Button>
          </CardContent>
        </Card>

        {/* Appearance Settings */}
        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Appearance
            </CardTitle>
            <CardDescription>
              Customize the look and feel of your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="p-3 bg-surface rounded-lg">
                <Label className="text-sm font-medium mb-2 block">Theme</Label>
                <div className="grid grid-cols-3 gap-2">
                  <Button variant="outline" size="sm" className="text-xs">
                    Light
                  </Button>
                  <Button variant="premium" size="sm" className="text-xs">
                    Dark
                  </Button>
                  <Button variant="outline" size="sm" className="text-xs">
                    Auto
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div>
                  <Label className="text-sm font-medium">Animations</Label>
                  <p className="text-xs text-muted-foreground">Enable smooth animations</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div>
                  <Label className="text-sm font-medium">Compact Mode</Label>
                  <p className="text-xs text-muted-foreground">Reduce spacing and padding</p>
                </div>
                <Switch />
              </div>
            </div>

            <Button variant="premium" className="w-full">
              Apply Theme Settings
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* System Information */}
      <Card variant="surface">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5" />
            System Information
          </CardTitle>
          <CardDescription>
            Dashboard and system details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center p-4 bg-surface/50 rounded-lg">
              <p className="text-sm font-medium text-foreground">Version</p>
              <p className="text-xs text-muted-foreground">v1.0.0</p>
            </div>
            <div className="text-center p-4 bg-surface/50 rounded-lg">
              <p className="text-sm font-medium text-foreground">Last Updated</p>
              <p className="text-xs text-muted-foreground">January 2024</p>
            </div>
            <div className="text-center p-4 bg-surface/50 rounded-lg">
              <p className="text-sm font-medium text-foreground">Environment</p>
              <p className="text-xs text-muted-foreground">Production</p>
            </div>
            <div className="text-center p-4 bg-surface/50 rounded-lg">
              <p className="text-sm font-medium text-foreground">Status</p>
              <p className="text-xs text-success">Online</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;