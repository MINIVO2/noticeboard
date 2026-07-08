import { useState } from "react";

import Layout from "@/components/Layout";
import NoticeList from "@/components/NoticeList";
import type { NoticeRecord } from "@/lib/notices";
import { prisma } from "@/lib/prisma";

type HomePageProps = {
  initialNotices: NoticeRecord[];
};

export default function HomePage({ initialNotices }: HomePageProps) {
  const [notices, setNotices] = useState(initialNotices);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleDelete = async (notice: NoticeRecord) => {
    const confirmed = window.confirm(
      `Delete "${notice.title}"? This action cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(notice.id);
    setErrorMessage("");

    try {
      const response = await fetch(`/api/notices/${notice.id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        const data = (await response.json()) as { message?: string };

        setErrorMessage(data.message ?? "Unable to delete the notice.");
        return;
      }

      setNotices((currentNotices) =>
        currentNotices.filter((currentNotice) => currentNotice.id !== notice.id)
      );
    } catch {
      setErrorMessage("Something went wrong while deleting the notice.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Layout title="Notice Board">
      <section className="mb-7 flex flex-col gap-3">
        <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
          Latest Notices
        </h2>
      </section>

      {errorMessage ? (
        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage}
        </div>
      ) : null}

      <NoticeList
        notices={notices}
        deletingId={deletingId}
        onDelete={handleDelete}
      />
    </Layout>
  );
}

export async function getServerSideProps() {
  // Sorting urgent notices first.
  const notices = await prisma.notice.findMany({
    orderBy: [{ priority: "desc" }, { publishDate: "desc" }, { createdAt: "desc" }]
  });

  return {
    props: {
      initialNotices: notices.map((notice) => ({
        ...notice,
        publishDate: notice.publishDate.toISOString(),
        createdAt: notice.createdAt.toISOString(),
        updatedAt: notice.updatedAt.toISOString()
      }))
    }
  };
}
