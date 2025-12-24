'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';

export default function Navigation() {
    const pathname = usePathname();
    const { data: session } = useSession();
    const isAdmin = session?.user?.role === 'admin';

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/gallery', label: 'Gallery' },
        { href: '/events', label: 'Events' },
        { href: '/videos', label: 'Videos' },
        { href: '/learning', label: 'Learning' },
    ];

    if (isAdmin) {
        navLinks.push({ href: '/admin', label: 'Admin' });
    }

    return (
        <nav className="fixed top-0 left-0 w-full bg-deep-space/85 backdrop-blur-lg border-b border-white/10 z-50">
            <div className="container mx-auto px-8 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3">
                        <span className="text-4xl">🌌</span>
                        <span className="font-display text-2xl font-black gradient-text">
                            ASTRONET
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <ul className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`relative font-medium transition-colors pb-1 ${pathname === link.href
                                            ? 'text-star-white after:w-full'
                                            : 'text-stardust hover:text-star-white after:w-0'
                                        } after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-gradient-cosmic after:transition-all after:duration-300 hover:after:w-full`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        {session ? (
                            <li>
                                <button
                                    onClick={() => signOut()}
                                    className="px-4 py-2 bg-gradient-cosmic rounded-lg font-semibold hover:opacity-90 transition-opacity"
                                >
                                    Sign Out
                                </button>
                            </li>
                        ) : (
                            <li>
                                <Link
                                    href="/login"
                                    className="px-4 py-2 bg-gradient-cosmic rounded-lg font-semibold hover:opacity-90 transition-opacity"
                                >
                                    Sign In
                                </Link>
                            </li>
                        )}
                    </ul>

                    {/* Mobile Menu Button (simplified for now) */}
                    <button className="md:hidden text-star-white">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
    );
}
