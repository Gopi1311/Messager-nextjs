"use client";

import { useState, useMemo } from "react";
import { BsEmojiSmile } from "react-icons/bs";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { dateConvert } from "../../utils/dateConvert";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

type EventType = {
  _id: string;
  name: string;
  message: string;
  createdAt: string;
};

export default function EventsList({ allEvents }: { allEvents: EventType[] }) {
  const reactions = ["👍", "❤️", "🚫"];

  const [events, setEvents] = useState(allEvents);
  const [openPopupId, setOpenPopupId] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [selectedReactions, setSelectedReactions] = useState<
    Record<string, string>
  >({});

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"new" | "old">("new");

  const handleReaction = (id: string, reaction: string) => {
    setSelectedReactions((prev) => {
      if (prev[id] === reaction) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: reaction };
    });
    setOpenPopupId(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this message?")) return;

    const snapshot = events;
    setEvents((prev) => prev.filter((e) => e._id !== id));
    setOpenMenuId(null);

    try {
      const res = await fetch(`/api/events/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Event deleted ✅");
    } catch {
      toast.error("Failed to delete");
      setEvents(snapshot);
    }
  };

  const filteredEvents = useMemo(() => {
    return [...events]
      .filter(
        (e) =>
          e.name.toLowerCase().includes(search.toLowerCase()) ||
          e.message.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) =>
        sortOrder === "new"
          ? +new Date(b.createdAt) - +new Date(a.createdAt)
          : +new Date(a.createdAt) - +new Date(b.createdAt)
      );
  }, [events, search, sortOrder]);

  return (
    <div className="flex flex-col h-[75vh] max-h-[600px]">
      <div className="flex gap-3 mb-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search events..."
          className="border rounded-md px-3 py-2 text-sm w-full"
        />
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as "new" | "old")}
          className="border rounded-md px-2 py-2 text-sm"
        >
          <option value="new">Newest</option>
          <option value="old">Oldest</option>
        </select>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 pr-1">
        {filteredEvents.map((ev) => (
          <div key={ev._id} className="flex">
            <div className="relative w-full pr-10">
              <div className="relative bg-[#DCF8C6] px-4 py-3 rounded-2xl shadow-sm">
                <div className="flex justify-between">
                  <p className="text-xs font-semibold text-green-700">
                    {ev.name}
                  </p>

                  <button
                    onClick={() =>
                      setOpenMenuId(openMenuId === ev._id ? null : ev._id)
                    }
                  >
                    <HiOutlineDotsVertical />
                  </button>
                </div>

                <div
                  className="text-sm mt-1"
                  dangerouslySetInnerHTML={{ __html: ev.message }}
                />

                <div className="text-right text-[10px] text-gray-600 mt-1">
                  {dateConvert(ev.createdAt)}
                </div>

                {selectedReactions[ev._id] && (
                  <div className="absolute -bottom-3 right-2 bg-white px-1.5 py-[2px] rounded-full shadow text-xs">
                    {selectedReactions[ev._id]}
                  </div>
                )}

                {openMenuId === ev._id && (
                  <div className="absolute top-1 right-8 bg-white border shadow rounded-md z-20 w-20">
                    <button
                      onClick={() => handleDelete(ev._id)}
                      className="w-full px-3 py-1 text-left text-sm text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>

              {/* Emoji button */}
              <button
                onClick={() =>
                  setOpenPopupId(openPopupId === ev._id ? null : ev._id)
                }
                className="absolute right-2 bottom-2"
              >
                <BsEmojiSmile size={18} />
              </button>

              {/* Reaction popup */}
              {openPopupId === ev._id && (
                <div className="absolute top-1 right-1 bg-white border shadow px-3 py-2 rounded-full flex gap-4 z-30">
                  {reactions.map((icon) => {
                    const isSelected = selectedReactions[ev._id] === icon;

                    return (
                      <span
                        key={icon}
                        onClick={() => handleReaction(ev._id, icon)}
                        className={`relative text-xl cursor-pointer transition
                          ${
                            isSelected
                              ? "opacity-100"
                              : "opacity-60 hover:opacity-100"
                          }`}
                      >
                        {icon}
                        {isSelected && (
                          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full" />
                        )}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ))}

        {!filteredEvents.length && (
          <p className="text-center text-gray-500 text-sm">No events found</p>
        )}
      </div>

      <ToastContainer position="bottom-right" autoClose={2200} />
    </div>
  );
}
