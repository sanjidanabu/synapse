import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import { notFound } from 'next/navigation';


export default async function ItemDetailsPage({ params }) {
 
  const { id } = await params;

  let item = null;

  try {
    
    const client = await clientPromise;
    const db = client.db('synapse');
    
    
    item = await db.collection('items').findOne({ _id: new ObjectId(id) });
  } catch (error) {
    console.error("Database fetch error:", error);
    return notFound();
  }

 
  if (!item) {
    return notFound();
  }

  return (
    <div className="max-w-4xl mx-auto p-6 text-white my-10 bg-gray-900 border border-gray-800 rounded-xl shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       
        <div className="overflow-hidden rounded-lg border border-gray-800 bg-gray-950 flex items-center justify-center">
          <img 
            src={item.imageUrl || 'https://via.placeholder.com/400'} 
            alt={item.title} 
            className="w-full h-auto max-h-[400px] object-cover"
          />
        </div>
        
        {/* মেইন ইনফো */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="bg-purple-900 text-purple-200 text-xs font-semibold px-3 py-1 rounded-full border border-purple-700 uppercase tracking-wider">
              {item.category}
            </span>
            <h1 className="text-3xl font-bold mt-3 mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {item.title}
            </h1>
            <p className="text-2xl text-purple-400 font-bold mb-6">
              {item.price} Tokens
            </p>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              {item.shortDescription}
            </p>
          </div>
          
         
          <div className="border-t border-gray-800 pt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Rating:</span> 
              <span className="text-yellow-400 font-medium">⭐ {item.rating || 5} / 5</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Listed On:</span> 
              <span className="text-gray-300">{item.date ? new Date(item.date).toLocaleDateString() : 'N/A'}</span>
            </div>
          </div>
        </div>
      </div>

      
      {item.tags && (
        <div className="mt-8 border-t border-gray-800 pt-6">
          <h3 className="text-sm font-semibold text-gray-400 mb-3">Associated Tags:</h3>
          <div className="flex flex-wrap gap-2">
            {item.tags.split(',').map((tag, index) => (
              <span 
                key={index} 
                className="bg-gray-800 border border-gray-700 text-gray-300 text-xs px-3 py-1 rounded transition-colors hover:border-purple-500"
              >
                #{tag.trim()}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}