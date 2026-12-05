"use client";

import { usePathname } from "next/navigation";
import Breadcrumbs from "./Breadcrumbs";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteShell({
  children,
  breadcrumbLabels,
}: {
  children: React.ReactNode;
  breadcrumbLabels: Record<string, string>;
}) {
  const pathname = usePathname();
  if (pathname === "/studio" || pathname.startsWith("/studio/"))
    return children;
  return (
    <>
      <Navbar />
      <Breadcrumbs pathname={pathname} labels={breadcrumbLabels} />
      {children}
      <Footer />
    </>
  );
}
