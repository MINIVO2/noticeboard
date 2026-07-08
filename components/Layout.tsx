import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState, type PropsWithChildren } from "react";

type LayoutProps = PropsWithChildren<{
  title?: string;
}>;

export default function Layout({
  children,
  title = "Notice Board"
}: LayoutProps) {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navigationItems = [
    {
      href: "/",
      label: "All Notices",
      isActive: router.pathname === "/"
    },
    {
      href: "/notices/new",
      label: "Add Notice",
      isActive: router.pathname === "/notices/new"
    }
  ];

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta
          name="description"
          content="Notice board built with Next.js, Prisma, and Tailwind CSS."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="min-h-screen overflow-x-hidden bg-slate-100 text-slate-900">
        <aside
          className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200 bg-white transition-all duration-300 ${
            isSidebarOpen ? "w-[280px]" : "w-[88px]"
          } ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-5">
            <div className={`${isSidebarOpen ? "block" : "hidden"}`}>
              <p className="text-xs uppercase tracking-[0.28em] text-brand-600">
                Campus Updates
              </p>
              <h1 className="mt-2 text-2xl font-semibold text-slate-900">
                Notice Board
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setIsSidebarOpen((currentValue) => !currentValue)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
            >
              {isSidebarOpen ? "<<" : ">>"}
            </button>
          </div>

          <div className="flex-1 px-4 py-5">
            {isSidebarOpen ? (
              <nav className="flex flex-col gap-3">
                {navigationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      item.isActive
                        ? "bg-brand-600 text-white"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <span className="w-full text-left">{item.label}</span>
                  </Link>
                ))}
              </nav>
            ) : null}
          </div>
        </aside>

        <div
          className={`min-h-screen transition-all duration-300 ${
            isSidebarOpen ? "lg:pl-[280px]" : "lg:pl-[88px]"
          } pl-0 lg:pl-[88px]`}
        >
          <div className="min-h-screen px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
            <header className="mb-6 rounded-[24px] border border-slate-200 bg-white px-4 py-4 shadow-soft sm:mb-8 sm:px-6 sm:py-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-brand-600">
                    Campus Updates
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-3xl">
                    {title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSidebarOpen((currentValue) => !currentValue)}
                  className="self-start rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 lg:hidden"
                >
                  Menu
                </button>
              </div>
            </header>
            <main>{children}</main>
          </div>
        </div>
      </div>
    </>
  );
}
