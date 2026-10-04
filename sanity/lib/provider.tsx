"use client";

import { createContext, useContext, useMemo } from "react";
import type { SiteContent } from "./types";

const ContentContext = createContext<SiteContent | null>(null);

export function ContentProvider({
  content,
  children,
}: {
  content: Partial<SiteContent>;
  children: React.ReactNode;
}) {
  const parent = useContext(ContentContext);
  const merged = useMemo(
    () => ({ ...parent, ...content }) as SiteContent,
    [parent, content],
  );
  return (
    <ContentContext.Provider value={merged}>{children}</ContentContext.Provider>
  );
}

export function useSiteContent() {
  const content = useContext(ContentContext);
  if (!content)
    throw new Error("Site content must be rendered inside ContentProvider.");
  return content;
}
