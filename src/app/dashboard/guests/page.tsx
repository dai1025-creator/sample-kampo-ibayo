"use client";

import { Edit, Trash2 } from "lucide-react";

export default function GuestsPage() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Guests Page</h1>

      <div className="flex gap-2">
        <button className="bg-gray-600 hover:bg-gray-500 p-2 rounded text-white flex items-center gap-1">
          <Edit className="w-4 h-4" />
          Edit
        </button>

        <button className="bg-red-600 hover:bg-red-500 p-2 rounded text-white flex items-center gap-1">
          <Trash2 className="w-4 h-4" />
          Delete
        </button>
      </div>
    </div>
  );
}
