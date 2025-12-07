"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import dynamic from "next/dynamic";
import { Loader2, Sparkles } from "lucide-react";
import "react-quill/dist/quill.snow.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

type FormData = {
  name: string;
  message: string;
};

export default function MyForm() {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const [htmlContent, setHtmlContent] = useState("");
  const [loading, setLoading] = useState(false);

  const cleanHTML = (value: string) =>
    value
      .replace(/<(.|\n)*?>/g, "")
      .replace(/&nbsp;/g, "")
      .trim();

  const onSubmit = async (data: FormData) => {
    if (!cleanHTML(data.message)) {
      toast.error("✨ Event message can't be empty");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) throw new Error(result.error || "Failed to save");

      toast.success("🎉 Event created successfully!");
      reset();
      setHtmlContent("");
    } catch (err: any) {
      toast.error(err.message || "Server error! Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-50 via-white to-purple-100 p-6">
      <div
        className="w-full max-w-2xl bg-white rounded-3xl shadow-xl p-10 
        border border-gray-100 backdrop-blur-sm"
      >
        <h1 className="text-4xl font-extrabold text-gray-800 text-center mb-2">
          ✨ Create an Event
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Share something special with everyone
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Event Title
            </label>
            <input
              {...register("name", { required: "Event name is required" })}
              placeholder="Give your event a catchy title"
              className={`w-full p-3 rounded-xl border 
                ${
                  errors.name
                    ? "border-red-400"
                    : "border-gray-300 focus:border-blue-500"
                }
                focus:ring-2 focus:ring-blue-400 outline-none transition`}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Event Message
            </label>
            <div
              className={`rounded-xl border shadow-sm overflow-hidden transition
               ${
                 errors.message
                   ? "border-red-400"
                   : "border-gray-300 hover:border-blue-400"
               }`}
            >
              <ReactQuill
                theme="snow"
                value={htmlContent}
                onChange={(value) => {
                  setHtmlContent(value);
                  setValue("message", value, { shouldValidate: true });
                }}
                className="min-h-[120px]"
              />
            </div>
            {errors.message && (
              <p className="text-red-500 text-xs mt-1">
                {errors.message.message}
              </p>
            )}
          </div>
          <input
            type="hidden"
            {...register("message", {
              required: "Event message is required",
            })}
          />
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl text-lg font-semibold text-white
              flex items-center justify-center gap-2 transition-all
              ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 active:scale-95 shadow-lg"
              }`}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Saving...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Save Event
              </>
            )}
          </button>
        </form>
      </div>
      <ToastContainer position="bottom-right" autoClose={2200} />
    </div>
  );
}
