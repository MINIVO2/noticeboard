import { NoticeCategory, NoticePriority } from "@prisma/client";
import { useRouter } from "next/router";
import { useState, type ChangeEvent, type FormEvent } from "react";

import {
  categoryOptions,
  getNoticeFormValues,
  getNoticeFormValuesFromRecord,
  priorityOptions,
  type NoticeFormValues,
  type NoticeRecord
} from "@/lib/notices";

type NoticeFormProps = {
  heading: string;
  submitLabel: string;
  noticeId?: number;
  initialNotice?: NoticeRecord;
};

type FormErrors = {
  general: string;
  items: string[];
};

export default function NoticeForm({
  heading,
  submitLabel,
  noticeId,
  initialNotice
}: NoticeFormProps) {
  const router = useRouter();
  const [formValues, setFormValues] = useState<NoticeFormValues>({
    ...(initialNotice ? getNoticeFormValuesFromRecord(initialNotice) : getNoticeFormValues())
  });
  const [errors, setErrors] = useState<FormErrors>({ general: "", items: [] });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value
    }));
  };

  const handleRemoveImage = () => {
    setFormValues((currentValues) => ({
      ...currentValues,
      imageUrl: ""
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrors({ general: "", items: [] });

    const endpoint = noticeId ? `/api/notices/${noticeId}` : "/api/notices";
    const method = noticeId ? "PUT" : "POST";

    try {
      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formValues,
          imageUrl: formValues.imageUrl,
          category: formValues.category as NoticeCategory,
          priority: formValues.priority as NoticePriority
        })
      });

      const data = (await response.json()) as
        | { message?: string; errors?: string[] }
        | { notice: { id: number } };

      if (!response.ok) {
        setErrors({
          general: "Unable to save the notice.",
          items: "errors" in data && Array.isArray(data.errors) ? data.errors : []
        });
        return;
      }

      await router.push("/");
    } catch {
      setErrors({
        general: "Something went wrong while saving the notice.",
        items: []
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-soft sm:rounded-[28px] sm:p-6 sm:p-8">
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl font-semibold text-slate-900">
          {heading}
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Fill in the details below to publish the notice.
        </p>
      </div>

      {errors.general ? (
        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <p>{errors.general}</p>
          {errors.items.length > 0 ? (
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {errors.items.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <form className="space-y-5 sm:space-y-6" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Title
            </span>
            <input
              type="text"
              name="title"
              value={formValues.title}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Publish Date
            </span>
            <input
              type="date"
              name="publishDate"
              value={formValues.publishDate}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              required
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            Body
          </span>
          <textarea
            name="body"
            value={formValues.body}
            onChange={handleChange}
            rows={7}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            required
          />
        </label>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Category
            </span>
            <select
              name="category"
              value={formValues.category}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            >
              {categoryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Priority
            </span>
            <select
              name="priority"
              value={formValues.priority}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            >
              {priorityOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="space-y-3">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Image (Optional)
            </span>
            <input
              type="url"
              name="imageUrl"
              value={formValues.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          {formValues.imageUrl ? (
            <div className="rounded-2xl border border-slate-200 p-3">
              <img
                src={formValues.imageUrl}
                alt="Selected notice"
                className="h-48 w-full rounded-2xl object-cover"
              />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="mt-3 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                Remove Image
              </button>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isSubmitting ? "Saving..." : submitLabel}
          </button>
          <button
            type="button"
            onClick={() => router.push("/")}
            className="w-full rounded-full border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:w-auto"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
