"use client";

import useSWR from "swr";
import EventsList from "./EventsList";
import { LoadingOverlay } from "../../components/loadingSpinner";
const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function EventsPage() {
  const {
    data: events,
    isLoading,
    error,
  } = useSWR("/api/events", fetcher, {
    refreshInterval: 5000,
  });
  if (isLoading) {
    return <LoadingOverlay />;
  }
  if (error) {
    return (
      <div className="text-center text-red-500 mt-10">
        Failed to load events
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#ECE5DD] py-6 px-3">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg border ">
        <h1 className="text-center bg-green-600 text-2xl font-bold text-gray-700 mb-6 py-4 rounded-t-2xl text-white">
          Event Messages
        </h1>
        <div className="p-4">
          <EventsList allEvents={events?.data || []} />
        </div>
      </div>
    </div>
  );
}
