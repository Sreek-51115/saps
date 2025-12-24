'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminEventsPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: '',
        date: '',
        time: '',
        location: '',
        description: '',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const response = await fetch('/api/events', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setMessage('Event created successfully!');
                setFormData({ title: '', date: '', time: '', location: '', description: '' });
                router.refresh();
            } else {
                setMessage('Failed to create event');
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
                    Event <span className="gradient-text">Management</span>
                </h1>
                <p className="text-stardust">Create and manage upcoming events</p>
            </div>

            <div className="glass-card p-8 max-w-2xl">
                <h2 className="text-2xl font-semibold mb-6">Create New Event</h2>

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
                        <label className="block text-sm font-medium mb-2">Event Title</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                            className="w-full px-4 py-3 bg-deep-space/50 border border-white/20 rounded-lg focus:border-cosmic-purple focus:ring-2 focus:ring-cosmic-purple/50 outline-none transition-all"
                            placeholder="Geminid Meteor Shower Viewing"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Date</label>
                            <input
                                type="date"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                required
                                className="w-full px-4 py-3 bg-deep-space/50 border border-white/20 rounded-lg focus:border-cosmic-purple focus:ring-2 focus:ring-cosmic-purple/50 outline-none transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Time</label>
                            <input
                                type="text"
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                required
                                className="w-full px-4 py-3 bg-deep-space/50 border border-white/20 rounded-lg focus:border-cosmic-purple focus:ring-2 focus:ring-cosmic-purple/50 outline-none transition-all"
                                placeholder="8:00 PM - 2:00 AM"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Location</label>
                        <input
                            type="text"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            required
                            className="w-full px-4 py-3 bg-deep-space/50 border border-white/20 rounded-lg focus:border-cosmic-purple focus:ring-2 focus:ring-cosmic-purple/50 outline-none transition-all"
                            placeholder="Dark Sky Observatory"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                            rows={4}
                            className="w-full px-4 py-3 bg-deep-space/50 border border-white/20 rounded-lg focus:border-cosmic-purple focus:ring-2 focus:ring-cosmic-purple/50 outline-none transition-all resize-none"
                            placeholder="Experience one of the year's best meteor showers..."
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full px-6 py-3 bg-gradient-cosmic rounded-lg font-semibold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Creating...' : 'Create Event'}
                    </button>
                </form>
            </div>
        </div>
    );
}
