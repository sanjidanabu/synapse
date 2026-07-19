import clientPromise from '@/lib/mongodb';
import { NextResponse } from 'next/server';


export async function GET(request) {
  try {
    const client = await clientPromise;
    const db = client.db('synapse');
    
    
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    const sortBy = searchParams.get('sortBy') || 'newest';
    
    
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = 8; 
    const skip = (page - 1) * limit;

    
    let query = {};
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }
    if (category) {
      query.category = category;
    }

    
    let sortQuery = { date: -1 }; 
    if (sortBy === 'price_asc') sortQuery = { price: 1 };
    if (sortBy === 'price_desc') sortQuery = { price: -1 };

    
    const totalItems = await db.collection('items').countDocuments(query);
    const items = await db.collection('items')
      .find(query)
      .sort(sortQuery)
      .skip(skip)
      .limit(limit)
      .toArray();

    
    return NextResponse.json({
      items,
      totalPages: Math.ceil(totalItems / limit),
      currentPage: page
    });
    
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


export async function POST(request) {
  try {
    const client = await clientPromise;
    const db = client.db('synapse');
    
    const data = await request.json();
    
    
    const newItem = {
      ...data,
      price: Number(data.price),
      date: new Date(),
      rating: data.rating ? Number(data.rating) : 5
    };

    const result = await db.collection('items').insertOne(newItem);
    return NextResponse.json({ message: 'Item added successfully', id: result.insertedId }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}