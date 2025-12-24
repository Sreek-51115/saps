import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function EventsPage() {
    const events = await prisma.event.findMany({
        where: {
            date: {
                gte: new Date(),
            },
        },
        orderBy: { date: 'asc' },
    });

    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat('en-US', {
            day: '2-digit',
            month: 'short',
        }).format(new Date(date));
    };

    const getDay = (date: Date) => {
        return new Date(date).getDate().toString().padStart(2, '0');
    };

    const getMonth = (date: Date) => {
        return new Intl.DateTimeFormat('en-US', { month: 'short' }).format(new Date(date)).toUpperCase();
    };

    return (
        <div className="min-h-screen pt-32 pb-16 px-8">
            <div className="container mx-auto max-w-5xl">
                {/* Header */}
                <h1 className="font-display text-5xl md:text-6xl font-bold text-center mb-4">
                    Upcoming <span className="gradient-text">Events</span>
                </h1>
                <p className="text-xl text-stardust text-center mb-16">
                    Join us for exciting astronomical experiences
                </p>

                {/* Events Timeline */}
                {events.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-2xl text-stardust mb-8">No upcoming events at the moment.</p>
                        <p className="text-stardust">Check back soon for new astronomy events!</p>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {events.map((event) => (
                            <div
                                key={event.id}
                                className="glass-card p-6 md:p-8 flex flex-col md:flex-row gap-6 hover:translate-x-2 hover-glow transition-all duration-300"
                            >
                                {/* Date Badge */}
                                <div className="flex-shrink-0 w-24 h-24 bg-gradient-cosmic rounded-xl flex flex-col items-center justify-center">
                                    <span className="text-4xl font-display font-bold">{getDay(event.date)}</span>
                                    <span className="text-sm font-semibold tracking-wider">{getMonth(event.date)}</span>
                                </div>

                                {/* Event Details */}
                                <div className="flex-1">
                                    <h3 className="text-2xl md:text-3xl font-bold mb-3">{event.title}</h3>
                                    <p className="text-stardust mb-2">🕐 {event.time}</p>
                                    <p className="text-stardust mb-4">📍 {event.location}</p>
                                    <p className="text-stardust leading-relaxed mb-6">{event.description}</p>
                                    <button className="px-6 py-2 bg-gradient-cosmic rounded-lg font-semibold hover:-translate-y-1 transition-all">
                                        Register Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
