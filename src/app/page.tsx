"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

export default function MyForm() {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const [htmlContent, setHtmlContent] = useState("");

  const cleanHTML = (value: string) => {
    return value.replace(/<(.|\n)*?>/g, "").trim(); 
  };

  const onSubmit = async (data: any) => {
    if (cleanHTML(data.message).length === 0) {
      toast.error("Event message cannot be empty!");
      return;
    }

    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      console.log("Saved:", result);

      if (result.success) {
        toast.success("🎉 Event created successfully!");

        reset();
        setHtmlContent("");
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch (error) {
      toast.error("Server error! Try again.");
      console.error("Error:", error);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-gray-50 to-gray-200 p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-10 border border-gray-100 transition-all hover:shadow-xl">
        
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-8 tracking-tight">
          Create an Event
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

          <div className="space-y-1">
            <label className="text-lg font-semibold text-gray-800">Event Name</label>
            <input
              {...register("name", { required: "Event Name is required" })}
              placeholder="Enter event title"
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 
              focus:ring-blue-500 focus:border-blue-500 transition outline-none text-gray-900"
            />
            {errors.name && (
              <p className="text-red-600 text-sm">
                {errors.name.message?.toString()}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-lg font-semibold text-gray-800">
              Event Message
            </label>

            <div
              className="border border-gray-300 rounded-lg shadow-sm bg-white 
              hover:border-blue-400 transition"
            >
              <ReactQuill
                theme="snow"
                value={htmlContent}
                onChange={(value) => {
                  setHtmlContent(value);
                  setValue("message", value, { shouldValidate: true });
                }}
                className="min-h-[180px]"
              />
            </div>

            {errors.message && (
              <p className="text-red-600 text-sm">
                {errors.message.message?.toString()}
              </p>
            )}
          </div>

          <input
            type="hidden"
            {...register("message", {
              required: "Event Message is required",
            })}
          />

          <button
            type="submit"
            className="w-full py-3 mt-4 bg-blue-600 text-white text-lg font-semibold 
            rounded-xl shadow-md hover:bg-blue-700 active:scale-95 transition-all"
          >
            Save Event
          </button>
        </form>
      </div>

      <ToastContainer position="bottom-right" autoClose={2200} />
    </div>
  );
}
