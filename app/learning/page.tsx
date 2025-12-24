'use client';

import { useState } from 'react';
import { prisma } from '@/lib/prisma';

// In a real app, you'd fetch this server-side or via API
const learningContent = {
    tutorials: [
        { id: 1, title: "Beginner's Guide to Telescopes", lessons: 6, duration: '2.5 hours', icon: '📖' },
        { id: 2, title: 'Star Chart Navigation', lessons: 8, duration: '3 hours', icon: '🌟' },
        { id: 3, title: 'Astrophotography Basics', lessons: 10, duration: '4 hours', icon: '📷' },
    ],
    sessions: [
        { id: 1, title: 'Introduction to Spectroscopy', date: 'Dec 10, 2024', duration: '2 hours' },
        { id: 2, title: 'Solar System Observations', date: 'Nov 28, 2024', duration: '1.5 hours' },
    ],
    analysis: [
        { id: 1, title: 'Image Processing with FITS', level: 'Advanced', duration: '5 hours', icon: '📊' },
        { id: 2, title: 'Photometry Fundamentals', level: 'Intermediate', duration: '4 hours', icon: '🔢' },
    ],
};

export default function LearningPage() {
    const [activeTab, setActiveTab] = useState('tutorials');

    return (
        <div className="min-h-screen pt-32 pb-16 px-8">
            <div className="container mx-auto max-w-6xl">
                {/* Header */}
                <h1 className="font-display text-5xl md:text-6xl font-bold text-center mb-4">
                    Observational <span className="gradient-text">Learning</span>
                </h1>
                <p className="text-xl text-stardust text-center mb-12">
                    Resources for aspiring astronomers
                </p>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {['tutorials', 'sessions', 'analysis'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-8 py-3 rounded-xl font-semibold capitalize transition-all ${activeTab === tab
                                    ? 'bg-gradient-cosmic shadow-[0_0_30px_rgba(103,126,234,0.5)]'
                                    : 'glass-card hover:border-cosmic-purple/50'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="animate-fade-in">
                    {activeTab === 'tutorials' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {learningContent.tutorials.map((tutorial) => (
                                <div key={tutorial.id} className="glass-card p-8 hover:-translate-y-3 hover-glow transition-all">
                                    <div className="text-5xl mb-4">{tutorial.icon}</div>
                                    <h3 className="text-2xl font-semibold mb-4">{tutorial.title}</h3>
                                    <p className="text-stardust mb-6">
                                        Learn essential skills for your astronomical journey.
                                    </p>
                                    <div className="flex items-center gap-2 text-accent-cyan text-sm mb-6">
                                        <span>{tutorial.lessons} lessons</span>
                                        <span>•</span>
                                        <span>{tutorial.duration}</span>
                                    </div>
                                    <button className="w-full px-6 py-2 bg-gradient-cosmic rounded-lg font-semibold hover:opacity-90 transition-opacity">
                                        Start Learning
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'sessions' && (
                        <div className="space-y-6 max-w-4xl mx-auto">
                            {learningContent.sessions.map((session) => (
                                <div key={session.id} className="glass-card p-6 flex flex-col md:flex-row gap-6 items-center">
                                    <div className="flex-shrink-0 w-32 h-24 bg-gradient-nebula rounded-xl flex items-center justify-center">
                                        <span className="text-4xl">📹</span>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-semibold mb-2">{session.title}</h3>
                                        <p className="text-stardust mb-1">
                                            Understanding advanced astronomical concepts
                                        </p>
                                        <span className="text-sm text-accent-cyan">Recorded: {session.date}</span>
                                    </div>
                                    <button className="px-6 py-2 bg-gradient-cosmic rounded-lg font-semibold hover:opacity-90 transition-opacity">
                                        Watch
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'analysis' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            {learningContent.analysis.map((course) => (
                                <div key={course.id} className="glass-card p-8 hover:-translate-y-3 hover-glow transition-all">
                                    <div className="text-5xl mb-4">{course.icon}</div>
                                    <h3 className="text-2xl font-semibold mb-4">{course.title}</h3>
                                    <p className="text-stardust mb-6">
                                        Advanced data analysis techniques for astronomical research.
                                    </p>
                                    <div className="flex items-center gap-2 text-accent-cyan text-sm mb-6">
                                        <span>{course.level}</span>
                                        <span>•</span>
                                        <span>{course.duration}</span>
                                    </div>
                                    <button className="w-full px-6 py-2 bg-gradient-cosmic rounded-lg font-semibold hover:opacity-90 transition-opacity">
                                        Download Materials
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
