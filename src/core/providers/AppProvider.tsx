import { AnimateUIProvider } from "@animate-ui/react/provider";
import { Suspense, type PropsWithChildren } from "react";

import { QueryProvider } from "./QueryProvider";
// import { Toaster } from '@/shared/shadcn/components/ui/toast';

export function AppProviders({ children }: PropsWithChildren) {
  // useTimezoneStore((state) => state.timezone);

  return (
    <QueryProvider>
      <AnimateUIProvider reducedMotion="user">
        <Suspense>{children}</Suspense>
      </AnimateUIProvider>
      {/* <Toaster /> */}
    </QueryProvider>
  );
}
