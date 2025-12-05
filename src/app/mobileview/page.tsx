
import Event from "../../lib/models/EventPost";
import { connectDB } from "yes@/lib/db";
import { dateConvert } from "yes@/utils/dateConvert";
import { BsEmojiSmile } from "react-icons/bs";
export default async function AllEventsPage() {
  await connectDB();
  const reactions = ["👍", "❤️", "🚫"];
  const allEvents = await Event.find().sort({ createdAt: 1 }).lean();
  console.log(allEvents);
  let popup = false;

  if (!allEvents.length) {
    return <div className="text-center mt-20 text-xl">No Events Found</div>;
  }

  return (
    <div className="min-h-screen bg-[#ECE5DD] py-6 px-3">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg border p-4">
        <h1 className="text-center text-2xl font-bold text-gray-700 mb-6">
          Event Messages
        </h1>
        <div className="space-y-6">
          {allEvents.map((ev: any) => (
            <div key={ev._id} className="flex items-end gap-2">
              <div className="relative max-w-[80%] bg-[#DCF8C6] p-4 rounded-2xl shadow-md border text-gray-900">
                <p className="font-semibold text-sm text-green-700 mb-1">
                  {ev.name}
                </p>
                <div
                  className="text-sm"
                  dangerouslySetInnerHTML={{ __html: ev.message }}
                />
                <span className="text-[10px] text-gray-600 absolute right-2 bottom-1">
                  {dateConvert(ev.createdAt)}
                </span>
              </div>
              <div className="group relative">
                <button >
                  <BsEmojiSmile
                    size={22}
                    className="text-gray-600 cursor-pointer"
                  />
                </button>
                {popup && (
                  <div
                    className="
                    absolute right-0 bottom-8 hidden group-hover:flex 
                    gap-2 bg-white border shadow-lg p-2 rounded-full
                  "
                  >
                    {reactions.map((icon, i) => (
                      <span
                        key={i}
                        className="text-xl cursor-pointer hover:scale-125 transition"
                      >
                        {icon}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
