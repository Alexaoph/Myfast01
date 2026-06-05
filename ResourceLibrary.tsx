import React, { useState } from 'react';
import { BookOpen, FolderOpen, Plus, Trash2, Link, Globe, FileText, Download, Check, AlertCircle } from 'lucide-react';
import { ResourceItem, ResourceType } from '../types';

interface ResourceLibraryProps {
  resources: ResourceItem[];
  onAddResource: (newRes: { title: string; type: ResourceType; url: string; description: string }) => Promise<void>;
  onDeleteResource: (id: string) => Promise<void>;
}

export default function ResourceLibrary({ resources, onAddResource, onDeleteResource }: ResourceLibraryProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<ResourceType>('pdf');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url) {
      setErrorMsg('Please enter both title and delivery URL.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      await onAddResource({ title, type, url, description });
      setTitle('');
      setUrl('');
      setDescription('');
      setShowAddForm(false);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error configuring resource.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getIcon = (t: ResourceType) => {
    switch (t) {
      case 'notion':
        return <Globe className="w-5 h-5 text-gray-200" />;
      case 'pdf':
        return <FileText className="w-5 h-5 text-red-400" />;
      case 'google_drive':
        return <FolderOpen className="w-5 h-5 text-yellow-400" />;
      case 'website':
        return <Link className="w-5 h-5 text-blue-400" />;
      default:
        return <Link className="w-5 h-5 text-purple-400" />;
    }
  };

  const filtered = resources.filter(r => 
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-extrabold text-white tracking-tight">Resource Delivery Vault</h2>
          <p className="text-gray-400 text-sm">Store, update, and monitor digital files delivered automatically via DMs</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/10 cursor-pointer uppercase tracking-wider font-display font-semibold select-none"
        >
          {showAddForm ? 'Close Add Form' : 'Register Digital Asset'}
          {!showAddForm && <Plus className="w-4 h-4" />}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleCreate} className="glass-effect rounded-2xl p-6 border border-white/10 space-y-4 animate-fadeIn">
          <div className="flex items-center gap-2 text-white border-b border-white/5 pb-2">
            <BookOpen className="w-4 h-4 text-blue-400" />
            <h3 className="font-display font-bold text-sm">Register New Deliverable</h3>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label htmlFor="resource-title" className="block text-gray-400 text-xs font-medium mb-1.5">Deliverable Name / Title</label>
              <input
                id="resource-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 placeholder-gray-500 transition-all"
                placeholder="e.g. Creator Growth Guide V2 - PDF"
                required
              />
            </div>

            <div>
              <label htmlFor="resource-type" className="block text-gray-400 text-xs font-medium mb-1.5">Asset Type</label>
              <select
                id="resource-type"
                value={type}
                onChange={(e) => setType(e.target.value as ResourceType)}
                className="w-full px-3 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-medium"
              >
                <option value="pdf">PDF Handbook</option>
                <option value="google_drive">Google Drive Link</option>
                <option value="notion">Notion Workspace page</option>
                <option value="website">Public Web URL</option>
                <option value="file_download">Standard File Download</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="resource-url" className="block text-gray-400 text-xs font-medium mb-1.5">Access URL (Drive, PDF file, or Notion page)</label>
            <input
              id="resource-url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-3.5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 placeholder-gray-500 transition-all font-mono"
              placeholder="https://drive.google.com/drive/folders/..."
              required
            />
          </div>

          <div>
            <label htmlFor="resource-desc" className="block text-gray-400 text-xs font-medium mb-1.5">Brief Description</label>
            <textarea
              id="resource-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 placeholder-gray-500 transition-all"
              placeholder="Detail what users will achieve by receiving this deliverable asset..."
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-white/5">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs text-gray-300 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs text-white font-medium transition-all shadow-md shadow-blue-500/10 cursor-pointer"
            >
              {isSubmitting ? 'Configuring...' : 'Verify & Add'}
            </button>
          </div>
        </form>
      )}

      {/* Filter panel */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-80 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-all"
          placeholder="Search registered resources..."
        />
      </div>

      {filtered.length === 0 ? (
        <div className="glass-effect rounded-2xl p-12 border border-white/10 text-center space-y-3">
          <BookOpen className="w-12 h-12 text-gray-600 mx-auto" />
          <h3 className="font-display font-bold text-lg text-white">No delivery resources configured</h3>
          <p className="text-gray-400 text-sm max-w-md mx-auto">
            You need to map digital files to automations to trigger deliveries. Click the register button to define your first PDF or link!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((resource) => (
            <div key={resource.id} className="glass-effect glass-effect-hover rounded-2xl p-5 border border-white/10 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-white">
                    {getIcon(resource.type)}
                  </div>
                  <button
                    onClick={() => onDeleteResource(resource.id)}
                    className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                    title="Delete Asset"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs text-blue-400 font-semibold mb-1 uppercase font-display tracking-wide">
                    {resource.type.replace('_', ' ')}
                  </div>
                  <h4 className="font-display font-extrabold text-[#fff] text-base leading-tight">
                    {resource.title}
                  </h4>
                  <p className="text-gray-400 text-xs mt-2 line-clamp-2">
                    {resource.description || 'No description supplied.'}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                  <Download className="w-3.5 h-3.5 text-gray-500" />
                  <span>{resource.downloadCount} deliveries</span>
                </div>
                <a
                  href={resource.url}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  Verify Link <Globe className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
