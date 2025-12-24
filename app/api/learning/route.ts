import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

// GET - Fetch all learning resources
export async function GET() {
    try {
        const resources = await prisma.learning.findMany({
            orderBy: { createdAt: 'desc' },
        });

        return NextResponse.json(resources);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch resources' }, { status: 500 });
    }
}

// POST - Create new learning resource
export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { title, description, type, url, metadata } = body;

        if (!title || !type || !url) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const resource = await prisma.learning.create({
            data: {
                title,
                description,
                type,
                url,
                metadata: metadata ? JSON.parse(JSON.stringify(metadata)) : {},
            },
        });

        return NextResponse.json(resource, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create resource' }, { status: 500 });
    }
}

// DELETE - Remove learning resource
export async function DELETE(request: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'Missing resource ID' }, { status: 400 });
        }

        await prisma.learning.delete({
            where: { id },
        });

        return NextResponse.json({ message: 'Resource deleted' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete resource' }, { status: 500 });
    }
}
