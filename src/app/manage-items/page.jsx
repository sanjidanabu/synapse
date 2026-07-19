"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ManageItemsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const loadItems = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/items?page=1");

        if (!response.ok) {
          throw new Error("Failed to load items");
        }

        const data = await response.json();

        console.log("API Response:", data);

        setItems(Array.isArray(data.items) ? data.items : []);
        setTotalPages(data.totalPages || 1);
        setCurrentPage(data.currentPage || 1);
      } catch (error) {
        console.error("Load items error:", error);
        setError("Failed to load items");
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    loadItems();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this item?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`/api/items/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete item");
      }

      alert("Item deleted successfully!");

      // Delete করার পর current page reload
      const reloadResponse = await fetch(
        `/api/items?page=${currentPage}`
      );

      const reloadData = await reloadResponse.json();

      setItems(
        Array.isArray(reloadData.items)
          ? reloadData.items
          : []
      );

    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete item.");
    }
  };

  const handlePageChange = async (page) => {
    try {
      setLoading(true);

      const response = await fetch(
        `/api/items?page=${page}`
      );

      if (!response.ok) {
        throw new Error("Failed to load items");
      }

      const data = await response.json();

      setItems(
        Array.isArray(data.items)
          ? data.items
          : []
      );

      setCurrentPage(data.currentPage || page);
      setTotalPages(data.totalPages || 1);

    } catch (error) {
      console.error("Pagination error:", error);
      setError("Failed to load items");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        Loading items...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 p-6 text-white">
      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">
            Manage Items
          </h1>

          <Link
            href="/add-items"
            className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg"
          >
            Add New Item
          </Link>
        </div>

        {error && (
          <div className="mb-4 bg-red-900 border border-red-600 p-4 rounded-lg">
            {error}
          </div>
        )}

        <div className="overflow-x-auto bg-gray-900 border border-gray-800 rounded-xl">

          <table className="w-full text-left">

            <thead>
              <tr className="bg-gray-800 text-gray-300 border-b border-gray-700">
                <th className="p-4">Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Rating</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-800">

              {items.map((item) => (
                <tr
                  key={item._id}
                  className="hover:bg-gray-800"
                >
                  <td className="p-4">
                    {item.title}
                  </td>

                  <td className="p-4 text-gray-400">
                    {item.category}
                  </td>

                  <td className="p-4 text-purple-400">
                    ${item.price}
                  </td>

                  <td className="p-4 text-yellow-400">
                    ⭐ {item.rating}
                  </td>

                  <td className="p-4 text-center">

                    <Link
                      href={`/items/${item._id}`}
                      className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded mr-2"
                    >
                      View
                    </Link>

                    <button
                      onClick={() => handleDelete(item._id)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                  </td>
                </tr>
              ))}

              {items.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="p-10 text-center text-gray-500"
                  >
                    No items available.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-6">

            <button
              onClick={() =>
                handlePageChange(currentPage - 1)
              }
              disabled={currentPage === 1}
              className="bg-gray-800 px-4 py-2 rounded disabled:opacity-40"
            >
              Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() =>
                handlePageChange(currentPage + 1)
              }
              disabled={currentPage === totalPages}
              className="bg-gray-800 px-4 py-2 rounded disabled:opacity-40"
            >
              Next
            </button>

          </div>
        )}

      </div>
    </div>
  );
}