import type { GetServerSidePropsContext } from "next";

import Layout from "@/components/Layout";
import NoticeForm from "@/components/NoticeForm";
import type { NoticeRecord } from "@/lib/notices";
import { prisma } from "@/lib/prisma";

type EditNoticePageProps = {
  notice: NoticeRecord;
};

export default function EditNoticePage({ notice }: EditNoticePageProps) {
  return (
    <Layout title="Edit Notice">
      <NoticeForm
        heading="Edit Notice"
        submitLabel="Update Notice"
        noticeId={notice.id}
        initialNotice={notice}
      />
    </Layout>
  );
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const id = Number(context.params?.id);

  if (Number.isNaN(id)) {
    return {
      notFound: true
    };
  }

  const notice = await prisma.notice.findUnique({
    where: { id }
  });

  if (!notice) {
    return {
      notFound: true
    };
  }

  return {
    props: {
      notice: {
        ...notice,
        publishDate: notice.publishDate.toISOString(),
        createdAt: notice.createdAt.toISOString(),
        updatedAt: notice.updatedAt.toISOString()
      }
    }
  };
}
