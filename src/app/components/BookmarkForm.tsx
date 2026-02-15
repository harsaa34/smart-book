"use client";

import { useForm } from "react-hook-form";
import { supabase } from "./../lib/supabase";

type FormData = {
  title: string;
  url: string;
};

// ⭐ ADDED props
export default function BookmarkForm({ onAdd }: any) {

  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {

    const { data: insertedData, error } = await supabase
      .from("bookmarks")
      .insert([
        {
          title: data.title,
          url: data.url
        }
      ])
      .select()
      .single();   // ⭐ ADDED (return inserted row)

    if (error) {
      console.log("Error:", error.message);
    } else {
      console.log("Bookmark added!");

      onAdd(insertedData);   // ⭐ ADDED (send to parent state)

      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mb-6 space-y-3">

      <input {...register("title")} placeholder="Title" className="border p-2 w-full" />

      <input {...register("url")} placeholder="URL" className="border p-2 w-full" />

      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
        Add Bookmark
      </button>

    </form>
  );
}
