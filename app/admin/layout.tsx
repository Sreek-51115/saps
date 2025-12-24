import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
        redirect('/');
    }

    const menuItems = [
        { href: '/admin', label: 'Dashboard', icon: '📊' },
        { href: '/admin/gallery', label: 'Gallery', icon: '🖼️' },
        { href: '/admin/events', label: 'Events', icon: '📅' },
        { href: '/admin/learning', label: 'Learning', icon: '📚' },
    ];

    return (
        <div className="min-h-screen pt-20">
            <div className="flex">
                {/* Sidebar */}
                <aside className="w-64 min-h-screen glass-card border-r border-white/10 p-6">
                    <div className="mb-8">
                        <h2 className="font-display text-2xl font-bold gradient-text mb-2">Admin Panel</h2>
                        <p className="text-stardust text-sm">Manage ASTRONET content</p>
                    </div>

                    <nav className="space-y-2">
                        {menuItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
                            >
                                <span className="text-2xl">{item.icon}</span>
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
