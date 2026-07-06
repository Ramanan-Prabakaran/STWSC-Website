import type { Metadata } from "next";
import GalleryGrid from "./GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery | Shankar Two Wheeler Service & Spare Centre",
  description: "View our workshop, official Honda certifications, engine repair gallery, and past achievements at Shankar Two Wheeler Service & Spare Centre in Pondicherry.",
};

export default function GalleryPage() {
  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Gallery</h1>
          <p className="text-xl text-slate-600">
            Explore our official Honda credentials, workshop setup, and the precision engineering we bring to every Honda motorcycle and scooter.
          </p>
        </div>

        <GalleryGrid />
      </div>
    </div>
  );
}
