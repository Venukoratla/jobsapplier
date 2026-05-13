"use client";

import { useEffect, useState, useCallback } from "react";
import { JobLink } from "@/lib/types";
import Header from "@/components/header";
import LinkCard from "@/components/link-card";
import AddLinkModal from "@/components/add-link-modal";
import { Search, Inbox } from "lucide-react";

export default function Home() {
  const [links, setLinks] = useState<JobLink[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchLinks = useCallback(async () => {
    try {
      const res = await fetch("/api/links");
      const data = await res.json();
      if (Array.isArray(data)) {
        setLinks(data);
      } else {
        console.error("API returned non-array:", data);
        setLinks([]);
      }
    } catch (error) {
      console.error("Failed to fetch links:", error);
      setLinks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/links/${id}`, { method: "DELETE" });
      if (res.ok) {
        setLinks((prev) => prev.filter((link) => link._id !== id));
      }
    } catch (error) {
      console.error("Failed to delete link:", error);
    }
  };

  const filteredLinks = links.filter((link) =>
    link.companyName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <Header />

        {/* Search + Add */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
            <input
              type="text"
              placeholder="Search portals..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-purple-400/50 focus:bg-white/15 transition-all duration-200"
            />
          </div>
          <AddLinkModal onAdd={fetchLinks} />
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-white/20 border-t-purple-400 rounded-full animate-spin" />
          </div>
        )}

        {/* Empty State */}
        {!loading && links.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 mb-6">
              <Inbox className="w-16 h-16 text-white/20" />
            </div>
            <h2 className="text-2xl font-semibold text-white/70 mb-2">
              No portals saved yet
            </h2>
            <p className="text-white/40 max-w-md">
              Click &quot;Add Portal&quot; to save your first career portal shortcut.
              Start building your daily job hunt dashboard!
            </p>
          </div>
        )}

        {/* No search results */}
        {!loading && links.length > 0 && filteredLinks.length === 0 && (
          <div className="text-center py-16">
            <p className="text-white/50 text-lg">
              No portals match &quot;{search}&quot;
            </p>
          </div>
        )}

        {/* Grid */}
        {!loading && filteredLinks.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredLinks.map((link) => (
              <LinkCard key={link._id} link={link} onDelete={handleDelete} />
            ))}
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-16 text-white/20 text-sm">
          Job Portal Launcher &middot; Built for daily job hunting
        </footer>
      </div>
    </main>
  );
}
