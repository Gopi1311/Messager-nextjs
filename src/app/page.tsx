import Link from "next/link";
import { PlusCircle, Eye } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-100 p-6">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-3">
          🎉 Event Dashboard
        </h1>
        <p className="text-gray-500 text-lg mb-10">
          Create new events or explore what’s happening
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Create Event */}
          <Link
            href="/eventpost"
            className="group bg-white rounded-3xl p-8 shadow-lg
              hover:shadow-xl transition hover:-translate-y-1"
          >
            <div className="flex flex-col items-center gap-4">
              <PlusCircle size={48} className="text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-800">
                Create Event
              </h2>
              <p className="text-gray-500">
                Share announcements, updates, or special moments
              </p>
              <span className="text-blue-600 font-semibold group-hover:underline">
                Go →
              </span>
            </div>
          </Link>

          {/* View Events */}
          <Link
            href="/eventview"
            className="group bg-white rounded-3xl p-8 shadow-lg
              hover:shadow-xl transition hover:-translate-y-1"
          >
            <div className="flex flex-col items-center gap-4">
              <Eye size={48} className="text-purple-600" />
              <h2 className="text-2xl font-bold text-gray-800">
                View Events
              </h2>
              <p className="text-gray-500">
                See all posted events and reactions
              </p>
              <span className="text-purple-600 font-semibold group-hover:underline">
                Explore →
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
