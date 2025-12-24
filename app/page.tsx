import Link from 'next/link';

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="min-h-screen flex flex-col justify-center items-center text-center px-8 pt-24 pb-16 relative overflow-hidden">
                {/* Animated Glow Effect */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-cosmic-purple/20 to-transparent rounded-full animate-pulse-slow pointer-events-none" />

                <div className="relative z-10 max-w-5xl mx-auto animate-fade-in">
                    <h1 className="font-display text-6xl md:text-8xl font-black mb-8 leading-tight">
                        Explore the <span className="gradient-text">Cosmos</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-stardust mb-12 max-w-3xl mx-auto leading-relaxed">
                        Discover the wonders of the universe through our telescope observations,
                        educational programs, and community events
                    </p>
                    <div className="flex flex-wrap gap-6 justify-center">
                        <Link
                            href="/events"
                            className="px-8 py-4 bg-gradient-cosmic rounded-xl font-semibold text-lg hover:-translate-y-1 hover:shadow-[0_6px_25px_rgba(103,126,234,0.6)] transition-all duration-300 relative overflow-hidden group"
                        >
                            <span className="relative z-10">Upcoming Events</span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </Link>
                        <Link
                            href="/gallery"
                            className="px-8 py-4 bg-transparent border-2 border-white/30 rounded-xl font-semibold text-lg hover:bg-white/10 hover:border-white/50 hover:-translate-y-1 transition-all duration-300"
                        >
                            View Gallery
                        </Link>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-stardust scroll-indicator">
                    <span className="text-sm">Scroll to explore</span>
                    <div className="scroll-arrow" />
                </div>
            </section>

            {/* Activities Section */}
            <section className="py-24 px-8 bg-gradient-to-b from-transparent via-space-blue/30 to-transparent">
                <div className="container mx-auto max-w-6xl">
                    <h2 className="font-display text-5xl md:text-6xl font-bold text-center mb-4">
                        Our <span className="gradient-text">Activities</span>
                    </h2>
                    <p className="text-xl text-stardust text-center mb-16">
                        Engage with astronomy through diverse programs and experiences
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: '🔭', title: 'Telescope Observations', desc: 'Join our weekly stargazing sessions using professional-grade telescopes to observe planets, nebulae, and distant galaxies.' },
                            { icon: '📚', title: 'Workshops & Seminars', desc: 'Learn from expert astronomers about astrophysics, cosmology, and the latest discoveries in space science.' },
                            { icon: '🎓', title: 'Student Programs', desc: 'Special programs designed for students including mentorship, research opportunities, and hands-on projects.' },
                            { icon: '📸', title: 'Astrophotography', desc: 'Capture stunning images of celestial objects with guidance from experienced astrophotographers.' },
                        ].map((activity, i) => (
                            <div
                                key={i}
                                className="glass-card p-8 text-center hover:-translate-y-3 hover:border-cosmic-purple/50 hover-glow transition-all duration-300"
                            >
                                <div className="text-6xl mb-4 drop-shadow-[0_0_20px_rgba(103,126,234,0.5)]">
                                    {activity.icon}
                                </div>
                                <h3 className="text-2xl font-semibold mb-4">{activity.title}</h3>
                                <p className="text-stardust leading-relaxed">{activity.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-24 px-8">
                <div className="container mx-auto max-w-6xl">
                    <div className="glass-card p-12 md:p-16">
                        <h2 className="font-display text-5xl font-bold mb-6">
                            About <span className="gradient-text">SAPS</span>
                        </h2>
                        <p className="text-xl text-stardust mb-6 leading-relaxed">
                            We are a passionate community of astronomy enthusiasts, students, and professionals
                            dedicated to exploring and sharing the wonders of the universe.
                        </p>
                        <p className="text-xl text-stardust mb-12 leading-relaxed">
                            Founded in 2010, our society has grown to over 500 members, conducting regular
                            observations, educational programs, and outreach activities to inspire the next
                            generation of astronomers.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                            {[
                                { number: '500+', label: 'Members' },
                                { number: '150+', label: 'Events/Year' },
                                { number: '5000+', label: 'Images Captured' },
                            ].map((stat, i) => (
                                <div key={i}>
                                    <div className="text-5xl font-display font-bold gradient-text mb-2">
                                        {stat.number}
                                    </div>
                                    <div className="text-stardust text-lg">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
