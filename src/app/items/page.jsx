"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ExplorePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search, Filter, Sort & Pagination States
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
    
      const queryParams = new URLSearchParams({ search, category, sortBy, page }).toString();
      const res = await fetch(`/api/items?${queryParams}`);
      const data = await res.json();
      
      setItems(data.items || []);
      setTotalPages(data.totalPages || 1);
      setLoading(false);
    };

   
    const delayDebounceFn = setTimeout(() => {
      fetchItems();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [search, category, sortBy, page]); 

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-white">Explore Items</h2>

      {/* 🔍 Search, Filter & Sort Section */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 bg-gray-900 p-4 rounded-lg border border-gray-800">
        <input 
          type="text" 
          placeholder="Search by title..." 
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }} 
          className="flex-1 bg-gray-800 text-white border border-gray-700 p-2 rounded focus:outline-none focus:border-purple-500"
        />
        
        <select 
          value={category} 
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
          className="bg-gray-800 text-white border border-gray-700 p-2 rounded focus:outline-none"
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Home">Home</option>
          <option value="Software">Software</option>
        </select>

        <select 
          value={sortBy} 
          onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
          className="bg-gray-800 text-white border border-gray-700 p-2 rounded focus:outline-none"
        >
          <option value="newest">Newest First</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {/* 📦 Cards Grid Section */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="bg-gray-800 animate-pulse h-80 rounded-lg"></div>
          ))}
        </div>
      ) : (
        <>
          {items.length === 0 ? (
            <div className="text-center text-gray-400 py-10">No items found matching your criteria.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {items.map((item) => (
                <div key={item._id} className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden flex flex-col justify-between h-full min-h-[380px]">
                  <img 
                    src={item.imageUrl || 'https://via.placeholder.com/150'} 
                    alt={item.title} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4 flex-grow">
                    <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.shortDescription}</p>
                    <div className="flex justify-between items-center text-sm text-gray-300">
                      <span className="font-bold text-purple-400">${item.price}</span>
                      <span className="bg-gray-800 px-2 py-1 rounded text-xs">{item.category}</span>
                    </div>
                  </div>
                  <div className="p-4 pt-0">
                    <Link href={`/items/${item._id}`} className="block w-full text-center bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded transition-colors text-sm">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* 📄 Pagination Section */}
      {!loading && totalPages > 1 && (
        <div className="flex justify-center items-center space-x-4 mt-10">
          <button 
            onClick={() => setPage(prev => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className={`px-4 py-2 rounded ${page === 1 ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-gray-700 hover:bg-gray-600 text-white transition-colors'}`}
          >
            Previous
          </button>
          
          <span className="text-gray-400">
            Page <span className="text-white font-bold">{page}</span> of {totalPages}
          </span>
          
          <button 
            onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
            disabled={page === totalPages}
            className={`px-4 py-2 rounded ${page === totalPages ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-gray-700 hover:bg-gray-600 text-white transition-colors'}`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}