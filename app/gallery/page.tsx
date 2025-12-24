import { prisma } from '@/lib/prisma';
import Image from 'next/image';

export default async function GalleryPage() {
    const images = await prisma.gallery.findMany({
        orderBy: { uploadedAt: 'desc' },
        include: { user: true },
    });

    const categories = ['all', 'nebula', 'galaxy', 'planet'];

    return (
        <div className="min-h-screen pt-32 pb-16 px-8">
            <div className="container mx-auto max-w-7xl">
                {/* Header */}
                <h1 className="font-display text-5xl md:text-6xl font-bold text-center mb-4">
                    Telescope <span className="gradient-text">Gallery</span>
                </h1>
                <p className="text-xl text-stardust text-center mb-12">
                    Breathtaking images captured by our community
                </p>

                {/* Category Filter (Client-side would be better, keeping simple for now) */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className="px-6 py-2 glass-card hover:bg-gradient-cosmic transition-all capitalize"
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                {images.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-2xl text-stardust">No images yet. Check back soon!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {images.map((image) => (
                            <div
                                key={image.id}
                                className="group relative rounded-2xl overflow-hidden aspect-[4/3] hover:scale-105 hover-glow transition-all duration-300 cursor-pointer"
                            >
                                <Image
                                    src={image.imageUrl}
                                    alt={image.title}
                                    fill
                                    className="object-cover group-hover:scale-110 group-hover:brightness-75 transition-all duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <h3 className="text-2xl font-bold mb-2">{image.title}</h3>
                                        {image.description && (
                                            <p className="text-stardust line-clamp-2">{image.description}</p>
                                        )}
                                        <span className="inline-block mt-2 px-3 py-1 bg-cosmic-purple/50 rounded-full text-sm">
                                            {image.category}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
