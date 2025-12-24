'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function AdminGalleryPage() {
    const router = useRouter();
    const { data: session } = useSession();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'nebula',
        imageUrl: '',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const response = await fetch('/api/gallery', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setMessage('Image uploaded successfully!');
                setFormData({ title: '', description: '', category: 'nebula', imageUrl: '' });
                router.refresh();
            } else {
                setMessage('Failed to upload image');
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
                    Gallery <span className="gradient-text">Management</span>
                </h1>
                <p className="text-stardust">Upload and manage telescope images</p>
            </div>

            <div className="glass-card p-8 max-w-2xl">
                <h2 className="text-2xl font-semibold mb-6">Upload New Image</h2>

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
                            placeholder="Orion Nebula"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={3}
                            className="w-full px-4 py-3 bg-deep-space/50 border border-white/20 rounded-lg focus:border-cosmic-purple focus:ring-2 focus:ring-cosmic-purple/50 outline-none transition-all resize-none"
                            placeholder="M42 - Star-forming region"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Category</label>
                        <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-4 py-3 bg-deep-space/50 border border-white/20 rounded-lg focus:border-cosmic-purple focus:ring-2 focus:ring-cosmic-purple/50 outline-none transition-all"
                        >
                            <option value="nebula">Nebula</option>
                            <option value="galaxy">Galaxy</option>
                            <option value="planet">Planet</option>
                            <option value="star">Star</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Image URL</label>
                        <input
                            type="url"
                            value={formData.imageUrl}
                            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                            required
                            className="w-full px-4 py-3 bg-deep-space/50 border border-white/20 rounded-lg focus:border-cosmic-purple focus:ring-2 focus:ring-cosmic-purple/50 outline-none transition-all"
                            placeholder="https://example.com/image.jpg"
                        />
                        <p className="text-sm text-stardust mt-2">
                            Note: For production, you'd implement file upload. Using URL for simplicity.
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full px-6 py-3 bg-gradient-cosmic rounded-lg font-semibold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Uploading...' : 'Upload Image'}
                    </button>
                </form>
            </div>
        </div>
    );
}
