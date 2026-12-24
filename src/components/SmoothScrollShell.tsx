"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function SmoothScrollShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return <div id="heritage-scroll-shell">{children}</div>;
}
