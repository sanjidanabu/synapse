"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddSkillPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    category: 'Software',
    price: '',
    imageUrl: '',
    shortDescription: '',
    tags: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        alert("Skill added successfully to Synapse!");
        router.push('/'); 
      } else {
        alert("Failed to add skill.");
      }
    } catch (err) {
      alert("Error submitting form.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 text-white bg-gray-900 my-10 rounded-xl border border-gray-800 shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-purple-400">Add New Skill Listing</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Skill Title</label>
          <input 
            type="text" required placeholder="e.g., React & Next.js Expert Instruction"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            className="w-full bg-gray-800 border border-gray-700 p-3 rounded text-white focus:outline-none focus:border-purple-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select 
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full bg-gray-800 border border-gray-700 p-3 rounded text-white focus:outline-none"
            >
              <option value="Software">Software & Dev</option>
              <option value="Design">UI/UX Design</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Price / Tokens</label>
            <input 
              type="number" required placeholder="e.g., 40"
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
              className="w-full bg-gray-800 border border-gray-700 p-3 rounded text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Cover Image URL</label>
          <input 
            type="url" placeholder="https://example.com/banner.jpg"
            value={formData.imageUrl}
            onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
            className="w-full bg-gray-800 border border-gray-700 p-3 rounded text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea 
            rows="4" required placeholder="Describe what skills you are offering..."
            value={formData.shortDescription}
            onChange={(e) => setFormData({...formData, shortDescription: e.target.value})}
            className="w-full bg-gray-800 border border-gray-700 p-3 rounded text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Tags (Comma separated)</label>
          <input 
            type="text" placeholder="Frontend, React, Nextjs"
            value={formData.tags}
            onChange={(e) => setFormData({...formData, tags: e.target.value})}
            className="w-full bg-gray-800 border border-gray-700 p-3 rounded text-white"
          />
        </div>

        <button 
          type="submit" disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded transition-colors"
        >
          {loading ? "Saving..." : "Publish Skill"}
        </button>
      </form>
    </div>
  );
}