import type { Metadata } from "next";
import { Lato, Nunito_Sans, Roboto } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import { ContentProvider } from "@/sanity/lib/provider";
import { getSiteContent } from "@/sanity/lib/content";
import { sharedContent } from "@/sanity/lib/pick";
import { breadcrumbLabels } from "@/sanity/lib/breadcrumbs";

const lato = Lato({
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
});

const afacad = Nunito_Sans({
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-afacad",
});

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
});

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSiteContent();
  return {
    title: { default: seo.title, template: seo.titleTemplate },
    description: seo.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const content = await getSiteContent();
  return (
    <html
      lang="en"
      className={`${lato.variable} ${afacad.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-lato">
        <ContentProvider content={sharedContent(content)}>
          <SiteShell breadcrumbLabels={breadcrumbLabels(content)}>
            {children}
          </SiteShell>
        </ContentProvider>
      </body>
    </html>
  );
}
