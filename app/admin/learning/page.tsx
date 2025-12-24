'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLearningPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        type: 'tutorial',
        url: '',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const response = await fetch('/api/learning', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setMessage('Learning resource added successfully!');
                setFormData({ title: '', description: '', type: 'tutorial', url: '' });
                router.refresh();
            } else {
                setMessage('Failed to add resource');
            }
        } catch (error) {
            setMessage('An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="mb-8">
                <h1 className="font-display text-4xl font-bold mb-2">
                    Learning <span className="gradient-text">Management</span>
                </h1>
                <p className="text-stardust">Add and manage educational resources</p>
            </div>

            <div className="glass-card p-8 max-w-2xl">
                <h2 className="text-2xl font-semibold mb-6">Add New Resource</h2>

                {message && (
                    <div className={`p-4 rounded-lg mb-6 ${message.includes('success')
                            ? 'bg-green-500/20 border border-green-500/50 text-green-200'
                            : 'bg-red-500/20 border border-red-500/50 text-red-200'
                        }`}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2">Title</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                            className="w-full px-4 py-3 bg-deep-space/50 border border-white/20 rounded-lg focus:border-cosmic-purple focus:ring-2 focus:ring-cosmic-purple/50 outline-none transition-all"
                            placeholder="Introduction to Spectroscopy"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Type</label>
                        <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            className="w-full px-4 py-3 bg-deep-space/50 border border-white/20 rounded-lg focus:border-cosmic-purple focus:ring-2 focus:ring-cosmic-purple/50 outline-none transition-all"
                        >
                            <option value="tutorial">Tutorial</option>
                            <option value="session">Recorded Session</option>
                            <option value="analysis">Data Analysis</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={3}
                            className="w-full px-4 py-3 bg-deep-space/50 border border-white/20 rounded-lg focus:border-cosmic-purple focus:ring-2 focus:ring-cosmic-purple/50 outline-none transition-all resize-none"
                            placeholder="Understanding how we analyze starlight..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Resource URL or Link</label>
                        <input
                            type="url"
                            value={formData.url}
                            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                            required
                            className="w-full px-4 py-3 bg-deep-space/50 border border-white/20 rounded-lg focus:border-cosmic-purple focus:ring-2 focus:ring-cosmic-purple/50 outline-none transition-all"
                            placeholder="https://example.com/course or YouTube link"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full px-6 py-3 bg-gradient-cosmic rounded-lg font-semibold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Adding...' : 'Add Resource'}
                    </button>
                </form>
            </div>
        </div>
    );
}
