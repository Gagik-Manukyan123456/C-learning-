'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Trash2, ShieldCheck, ShieldOff } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import type { UserPublic } from '@shared';
import { Role } from '@shared';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserPublic[]>([]);
  const [query, setQuery] = useState('');

  const load = () =>
    api.get('/admin/users').then((r) => setUsers(r.data.data)).catch(() => {});

  useEffect(() => { load(); }, []);

  const deleteUser = async (id: string) => {
    if (!confirm('Delete this user permanently?')) return;
    await api.delete(`/admin/users/${id}`);
    toast.success('User deleted.');
    load();
  };

  const toggleRole = async (id: string, currentRole: Role) => {
    const newRole = currentRole === Role.ADMIN ? Role.STUDENT : Role.ADMIN;
    await api.patch(`/admin/users/${id}/role`, { role: newRole });
    toast.success(`Role updated to ${newRole}`);
    load();
  };

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-black">Manage Users</h1>
        <div className="w-72">
          <Input placeholder="Search users…" icon={Search} value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <div className="glass rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5 text-xs text-gray-500 uppercase tracking-widest">
                <th className="text-left px-6 py-3">User</th>
                <th className="text-left px-6 py-3">Role</th>
                <th className="text-left px-6 py-3">XP</th>
                <th className="text-left px-6 py-3">Joined</th>
                <th className="text-right px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((u, i) => (
                <motion.tr
                  key={u.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="hover:bg-white/2 transition-all"
                >
                  <td className="px-6 py-3">
                    <p className="font-medium text-gray-200">{u.name}</p>
                    <p className="text-xs text-gray-500">{u.email}</p>
                  </td>
                  <td className="px-6 py-3">
                    <Badge
                      label={u.role}
                      variant={u.role === Role.ADMIN ? 'pink' : 'gray'}
                    />
                  </td>
                  <td className="px-6 py-3 text-accent font-medium">{u.xp}</td>
                  <td className="px-6 py-3 text-gray-500">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => toggleRole(u.id, u.role)}
                        title={u.role === Role.ADMIN ? 'Demote to Student' : 'Promote to Admin'}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-primary-light hover:bg-primary/10 transition-all"
                      >
                        {u.role === Role.ADMIN ? (
                          <ShieldOff className="w-4 h-4" />
                        ) : (
                          <ShieldCheck className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        onClick={() => deleteUser(u.id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
