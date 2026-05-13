"use client";

import { ExternalLink, Trash2, Building2 } from "lucide-react";
import { JobLink } from "@/lib/types";
import Image from "next/image";
import { useState } from "react";

interface LinkCardProps {
  link: JobLink;
  onDelete: (id: string) => void;
}

export default function LinkCard({ link, onDelete }: LinkCardProps) {
  const [imgError, setImgError] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    onDelete(link._id);
  };

  const getFaviconUrl = (url: string) => {
    try {
      const domain = new URL(url).hostname;
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
    } catch {
      return "";
    }
  };

  const logoSrc = link.logoUrl || getFaviconUrl(link.url);
  const showFallback = !logoSrc || imgError;

  return (
    <div className="group relative rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-6 transition-all duration-300 hover:bg-white/20 hover:border-white/30 hover:scale-[1.03] hover:shadow-2xl hover:shadow-purple-500/10">
      {/* Delete button */}
      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className="absolute top-3 right-3 p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 bg-red-500/20 hover:bg-red-500/40 text-red-300 hover:text-red-200"
        title="Delete"
      >
        <Trash2 className="w-4 h-4" />
      </button>

      {/* Logo */}
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center overflow-hidden">
          {showFallback ? (
            <Building2 className="w-8 h-8 text-white/50" />
          ) : (
            <Image
              src={logoSrc}
              alt={link.companyName}
              width={48}
              height={48}
              className="object-contain"
              onError={() => setImgError(true)}
              unoptimized
            />
          )}
        </div>
      </div>

      {/* Company Name */}
      <h3 className="text-white font-semibold text-center text-lg mb-1 truncate">
        {link.companyName}
      </h3>

      {/* URL preview */}
      <p className="text-white/40 text-xs text-center truncate mb-4">
        {link.url.replace(/^https?:\/\//, "").split("/")[0]}
      </p>

      {/* Open button */}
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium text-sm transition-all duration-200 border border-white/10 hover:border-white/20"
      >
        <ExternalLink className="w-4 h-4" />
        Open Portal
      </a>
    </div>
  );
}
