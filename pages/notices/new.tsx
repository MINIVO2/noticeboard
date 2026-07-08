import Layout from "@/components/Layout";
import NoticeForm from "@/components/NoticeForm";

export default function NewNoticePage() {
  return (
    <Layout title="Add Notice">
      <NoticeForm heading="Add Notice" submitLabel="Create Notice" />
    </Layout>
  );
}

