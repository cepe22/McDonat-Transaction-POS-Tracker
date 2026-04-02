import React, { useState, useEffect } from 'react';
import { Tag, Plus, Edit2, Trash2, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { PromoTag } from '../types';
import { cn } from '../lib/utils';

export default function PromoTags() {
  const [tags, setTags] = useState<PromoTag[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTagName, setNewTagName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/promo-tags');
      const data = await response.json();
      setTags(data);
    } catch (err) {
      console.error('Failed to fetch tags', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddTag = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTagName) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/promo-tags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newTagName })
      });
      if (res.ok) {
        setNewTagName('');
        setShowAddModal(false);
        fetchTags();
      }
    } catch (err) {
      alert('Failed to add tag');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-gray-500">Manage promotional tags used in transactions.</p>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add New Tag
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {isLoading ? (
          <div className="col-span-full py-20 text-center text-gray-500">Loading tags...</div>
        ) : (
          tags.map((tag) => (
            <div key={tag.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-2 rounded-lg",
                  tag.active ? "bg-red-50 text-red-600" : "bg-gray-50 text-gray-400"
                )}>
                  <Tag className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{tag.name}</p>
                  <p className="text-xs text-gray-500">{tag.active ? 'Active' : 'Inactive'}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-xl font-bold">Add New Promo Tag</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>
            <form className="p-6 space-y-4" onSubmit={handleAddTag}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tag Name</label>
                <input 
                  autoFocus
                  value={newTagName}
                  onChange={(e) => setNewTagName(e.target.value)}
                  placeholder="e.g. TikTok Campaign"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-red-500" 
                  required
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-gray-600 font-medium">Cancel</button>
                <button 
                  type="submit" 
                  disabled={isSubmitting || !newTagName}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 disabled:opacity-50 flex items-center gap-2"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Create Tag
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
