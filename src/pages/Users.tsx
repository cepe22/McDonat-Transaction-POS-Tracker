import React, { useState, useEffect } from 'react';
import { User, Branch } from '../types';
import { 
  Plus, 
  Settings, 
  Shield, 
  Store, 
  User as UserIcon, 
  Edit2, 
  CheckCircle2, 
  XCircle,
  Loader2
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [userRes, branchRes] = await Promise.all([
        fetch('/api/users'),
        fetch('/api/branches')
      ]);
      setUsers(await userRes.json());
      setBranches(await branchRes.json());
    } catch (err) {
      console.error('Failed to fetch data', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleStatus = async (user: User) => {
    try {
      await fetch(`/api/users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: !user.active })
      });
      fetchData();
    } catch (err) {
      alert('Failed to update user status');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-gray-500">Manage staff accounts and branch assignments.</p>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add New User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full py-20 text-center text-gray-500">Loading users...</div>
        ) : (
          users.map((u) => (
            <div key={u.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col group">
              <div className="flex items-center justify-between mb-4">
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg",
                  u.role === 'admin' ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"
                )}>
                  {u.name.charAt(0)}
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleToggleStatus(u)}
                    className={cn(
                      "p-1.5 rounded-lg transition-colors",
                      u.active ? "text-green-600 hover:bg-green-50" : "text-red-600 hover:bg-red-50"
                    )}
                  >
                    {u.active ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900">{u.name}</h3>
              <div className="space-y-2 mt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <UserIcon className="w-4 h-4" />
                  {u.username}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Shield className="w-4 h-4" />
                  <span className="capitalize">{u.role}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Store className="w-4 h-4" />
                  {u.branchId ? branches.find(b => b.id === u.branchId)?.name : 'All Branches'}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className={cn(
                  "text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider",
                  u.active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                )}>
                  {u.active ? 'Active' : 'Inactive'}
                </span>
                <span className="text-xs text-gray-400">ID: {u.id}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-xl font-bold">Add New Staff Account</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>
            <form className="p-6 space-y-4" onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const data = Object.fromEntries(formData.entries());
              setIsSubmitting(true);
              try {
                const res = await fetch('/api/users', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(data)
                });
                if (res.ok) {
                  setShowAddModal(false);
                  fetchData();
                }
              } catch (err) {
                alert('Failed to add user');
              } finally {
                setIsSubmitting(false);
              }
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input name="name" required className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-red-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                  <input name="username" required className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-red-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                  <input name="password" type="password" required className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-red-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <select name="role" className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-red-500">
                      <option value="cashier">Cashier</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
                    <select name="branchId" className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-red-500">
                      <option value="">None (Admin)</option>
                      {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-gray-600 font-medium">Cancel</button>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 disabled:opacity-50 flex items-center gap-2"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
