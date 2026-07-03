"use client";
import { useState, useEffect } from "react";
import AssetLibrary from "@/components/AssetLibrary";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function LibraryPage() {
  const [skinsCreated, setSkinsCreated] = useState(null);

  useEffect(() => {
    fetch("/api/stats")
      .then((res) => res.json())
      .then((data) => setSkinsCreated(data.skinsCreated ?? 0))
      .catch(() => setSkinsCreated(0));
  }, []);

  return (
    <div className="h-screen flex flex-col bg-black text-[#f5f5f7] lg:overflow-hidden overflow-y-auto">
      <SiteHeader skinsCreated={skinsCreated} />

      <main className="flex-1 min-h-0 p-3 lg:p-4">
        <AssetLibrary />
      </main>

      <SiteFooter />
    </div>
  );
}
