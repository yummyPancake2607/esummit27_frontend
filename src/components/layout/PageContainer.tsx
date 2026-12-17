import type { ReactNode } from "react";

export function PageContainer({ children }: { children: ReactNode }) {
  return <main id="main" className="mx-auto w-full max-w-5xl space-y-4 px-4 pt-32 pb-12">{children}</main>;
}
