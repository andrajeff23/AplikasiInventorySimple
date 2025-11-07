import { PrismaClient } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const outgoingGoods = await prisma.outgoingGoods.findMany({
      include: {
        item: true,
      },
    });
    return NextResponse.json(outgoingGoods);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch outgoing goods' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { itemId, quantity, reason, date } = await request.json();

    // Check stock
    const item = await prisma.item.findUnique({ where: { id: itemId } });
    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }
    if (item.stock < quantity) {
      return NextResponse.json({ error: 'Insufficient stock' }, { status: 400 });
    }

    // Update item stock
    await prisma.item.update({
      where: { id: itemId },
      data: { stock: item.stock - quantity },
    });

    const outgoingGood = await prisma.outgoingGoods.create({
      data: {
        itemId,
        quantity,
        reason,
        date: date ? new Date(date) : new Date(),
      },
      include: {
        item: true,
      },
    });
    return NextResponse.json(outgoingGood, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create outgoing good' }, { status: 500 });
  }
}
