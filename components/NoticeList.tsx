import NoticeCard from "@/components/NoticeCard";
import type { NoticeRecord } from "@/lib/notices";

type NoticeListProps = {
  notices: NoticeRecord[];
  deletingId: number | null;
  onDelete: (notice: NoticeRecord) => Promise<void>;
};

export default function NoticeList({
  notices,
  deletingId,
  onDelete
}: NoticeListProps) {
  if (notices.length === 0) {
    return (
      <section className="rounded-[28px] border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-soft">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          No notices yet
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-500">
          Add the first notice to start sharing updates for exams, events, and
          general announcements.
        </p>
      </section>
    );
  }

  return (
    <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {notices.map((notice) => (
        <NoticeCard
          key={notice.id}
          notice={notice}
          deletingId={deletingId}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
