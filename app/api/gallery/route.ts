import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

// GET - Fetch all gallery images
export async function GET() {
    try {
        const images = await prisma.gallery.findMany({
            orderBy: { uploadedAt: 'desc' },
            include: { user: { select: { name: true, email: true } } },
        });

        return NextResponse.json(images);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch images' }, { status: 500 });
    }
}

// POST - Create new gallery image
export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { title, description, imageUrl, category } = body;

        if (!title || !imageUrl || !category) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const image = await prisma.gallery.create({
            data: {
                title,
                description,
                imageUrl,
                category,
                uploadedBy: session.user.id,
            },
        });

        return NextResponse.json(image, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create image' }, { status: 500 });
    }
}

// DELETE - Remove gallery image
export async function DELETE(request: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'Missing image ID' }, { status: 400 });
        }

        await prisma.gallery.delete({
            where: { id },
        });

        return NextResponse.json({ message: 'Image deleted' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete image' }, { status: 500 });
    }
}
