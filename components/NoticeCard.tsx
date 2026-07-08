import { NoticePriority } from "@prisma/client";
import Link from "next/link";

import {
  formatCategory,
  formatPriority,
  formatPublishDateFromString,
  type NoticeRecord
} from "@/lib/notices";

type NoticeCardProps = {
  notice: NoticeRecord;
  onDelete: (notice: NoticeRecord) => Promise<void>;
  deletingId: number | null;
};

export default function NoticeCard({
  notice,
  onDelete,
  deletingId
}: NoticeCardProps) {
  const isDeleting = deletingId === notice.id;

  return (
    <article className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-soft">
      {notice.imageUrl ? (
        <div className="h-40 w-full overflow-hidden border-b border-slate-200 sm:h-48">
          <img
            src={notice.imageUrl}
            alt={notice.title}
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2.5">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                {formatCategory(notice.category)}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                {formatPriority(notice.priority)}
              </span>
              {notice.priority === NoticePriority.URGENT ? (
                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                  Urgent
                </span>
              ) : null}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                {notice.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Published on {formatPublishDateFromString(notice.publishDate)}
              </p>
            </div>
          </div>
        </div>
        <p className="whitespace-pre-line text-sm leading-6 text-slate-600">
          {notice.body}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href={`/notices/${notice.id}/edit`}
            className="w-full rounded-full border border-slate-200 px-4 py-2 text-center text-sm font-medium text-slate-700 transition hover:border-slate-300 sm:w-auto"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDelete(notice)}
            disabled={isDeleting}
            className="w-full rounded-full border border-red-200 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </article>
  );
}
