import { PrismaClient } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const incomingGoods = await prisma.incomingGoods.findMany({
      include: {
        item: true,
      },
    });
    return NextResponse.json(incomingGoods);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch incoming goods' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { itemId, quantity, supplier, date } = await request.json();

    // Update item stock
    const item = await prisma.item.findUnique({ where: { id: itemId } });
    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }
    await prisma.item.update({
      where: { id: itemId },
      data: { stock: item.stock + quantity },
    });

    const incomingGood = await prisma.incomingGoods.create({
      data: {
        itemId,
        quantity,
        supplier,
        date: date ? new Date(date) : new Date(),
      },
      include: {
        item: true,
      },
    });
    return NextResponse.json(incomingGood, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create incoming good' }, { status: 500 });
  }
}
