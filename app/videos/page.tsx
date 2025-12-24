export default function VideosPage() {
    const videos = [
        {
            id: 1,
            title: 'Understanding Black Holes',
            author: 'Alex Kumar',
            duration: '12:45',
            thumbnail: '/videos/blackhole.jpg',
        },
        {
            id: 2,
            title: 'The Life Cycle of Stars',
            author: 'Priya Sharma',
            duration: '15:20',
            thumbnail: '/videos/stars.jpg',
        },
        {
            id: 3,
            title: 'Exoplanets: Finding Other Earths',
            author: 'Rahul Menon',
            duration: '18:30',
            thumbnail: '/videos/exoplanets.jpg',
        },
        {
            id: 4,
            title: 'Cosmic Microwave Background',
            author: 'Maya Patel',
            duration: '10:15',
            thumbnail: '/videos/cmb.jpg',
        },
    ];

    return (
        <div className="min-h-screen pt-32 pb-16 px-8">
            <div className="container mx-auto max-w-7xl">
                {/* Header */}
                <h1 className="font-display text-5xl md:text-6xl font-bold text-center mb-4">
                    Student <span className="gradient-text">Videos</span>
                </h1>
                <p className="text-xl text-stardust text-center mb-16">
                    Educational content created by our talented students
                </p>

                {/* Videos Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {videos.map((video) => (
                        <div
                            key={video.id}
                            className="glass-card overflow-hidden hover:-translate-y-3 hover:border-nebula-pink/50 transition-all duration-300 cursor-pointer group"
                        >
                            {/* Video Thumbnail */}
                            <div className="relative aspect-video bg-gradient-to-br from-cosmic-purple/30 to-nebula-pink/30 flex items-center justify-center overflow-hidden">
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                                <div className="relative z-10 w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <svg className="w-8 h-8 text-deep-space ml-1" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </div>
                            </div>

                            {/* Video Info */}
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2 line-clamp-2">{video.title}</h3>
                                <p className="text-stardust text-sm mb-1">By {video.author}</p>
                                <p className="text-accent-cyan text-sm">⏱ {video.duration}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
