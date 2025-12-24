import { prisma } from '@/lib/prisma';

export default async function AdminDashboard() {
    const [galleryCount, eventCount, learningCount, userCount] = await Promise.all([
        prisma.gallery.count(),
        prisma.event.count(),
        prisma.learning.count(),
        prisma.user.count(),
    ]);

    const stats = [
        { label: 'Gallery Images', value: galleryCount, icon: '🖼️', color: 'from-cosmic-purple to-nebula-pink' },
        { label: 'Upcoming Events', value: eventCount, icon: '📅', color: 'from-accent-cyan to-accent-violet' },
        { label: 'Learning Resources', value: learningCount, icon: '📚', color: 'from-accent-violet to-cosmic-purple' },
        { label: 'Total Users', value: userCount, icon: '👥', color: 'from-nebula-pink to-accent-gold' },
    ];

    return (
        <div>
            <div className="mb-8">
                <h1 className="font-display text-4xl font-bold mb-2">
                    Welcome to <span className="gradient-text">Admin Dashboard</span>
                </h1>
                <p className="text-stardust">Manage and monitor ASTRONET platform</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, i) => (
                    <div
                        key={i}
                        className="glass-card p-6 hover-glow hover:-translate-y-2 transition-all"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-4xl">{stat.icon}</span>
                            <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg opacity-20`} />
                        </div>
                        <div className="text-4xl font-display font-bold mb-2">{stat.value}</div>
                        <div className="text-stardust">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="glass-card p-8">
                <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <a
                        href="/admin/gallery"
                        className="p-6 bg-gradient-cosmic rounded-xl hover:opacity-90 transition-opacity text-center"
                    >
                        <div className="text-3xl mb-2">🖼️</div>
                        <div className="font-semibold">Upload Image</div>
                    </a>
                    <a
                        href="/admin/events"
                        className="p-6 bg-gradient-nebula rounded-xl hover:opacity-90 transition-opacity text-center"
                    >
                        <div className="text-3xl mb-2">📅</div>
                        <div className="font-semibold">Create Event</div>
                    </a>
                    <a
                        href="/admin/learning"
                        className="p-6 bg-gradient-aurora rounded-xl hover:opacity-90 transition-opacity text-center"
                    >
                        <div className="text-3xl mb-2">📚</div>
                        <div className="font-semibold">Add Resource</div>
                    </a>
                </div>
            </div>
        </div>
    );
}
