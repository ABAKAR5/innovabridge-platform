"use client";

import { useState } from "react";

export default function MarkReadButton({ id, isRead }: { id: string; isRead: boolean }) {
  const [loading, setLoading] = useState(false);

  async function toggle() {
    setLoading(true);
    await fetch(`/api/admin/messages/${id}/read`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isRead: !isRead }),
    });
    window.location.reload();
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className="text-xs bg-brand-turquoise text-white px-3 py-1 rounded-full disabled:opacity-60"
    >
      {loading ? "..." : isRead ? "Marquer non lu" : "Marquer lu"}
    </button>
  );
}
