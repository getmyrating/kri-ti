import PhotoCard from "@/components/PhotoCard";
import RFB from "@/components/RFB";
import { profile } from "@/config/profile";
import Link from "next/link";

export default function PhotographyPage() {
  if (!profile.photography) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-rose-900 dark:text-rose-100 mb-4">
            Photography section coming soon!
          </h1>
          <Link
            href="/"
            className="text-rose-600 hover:text-rose-700 dark:text-rose-300 dark:hover:text-rose-200 underline"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const { title, description, photos } = profile.photography;

  return (
    <div className="min-h-screen animated-gradient px-6 py-16">
      <main className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <Link
            href="/"
            className="inline-flex items-center text-rose-600 hover:text-rose-700 dark:text-rose-300 dark:hover:text-rose-200 mb-6"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-rose-900 dark:text-rose-100 mb-4">
            {title}
          </h1>
          <p className="text-lg text-rose-700 dark:text-rose-200 max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">
          {photos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </div>

        {photos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-rose-700 dark:text-rose-200 text-lg">
              No photos to display yet. Check back soon!
            </p>
          </div>
        )}
      </main>
      <RFB count={10} />
    </div>
  );
}
