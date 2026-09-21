'use client';

import { Settings } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function AdminSettingsPage() {
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-black mb-8 flex items-center gap-2">
        <Settings className="w-6 h-6 text-primary-light" />
        Platform Settings
      </h1>
      <div className="glass rounded-2xl p-6 border border-white/5 space-y-4">
        <Input label="Platform Name" defaultValue="CppMaster" />
        <Input label="Support Email" defaultValue="support@cppmaster.dev" type="email" />
        <Input label="Max Compiler Timeout (seconds)" defaultValue="5" type="number" />
        <Button className="mt-2">Save Settings</Button>
      </div>
    </div>
  );
}
