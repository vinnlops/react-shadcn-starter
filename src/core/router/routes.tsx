import HomePage from "@/pages/Home";
import { PageTransition } from "@/shared/shadcn/components/animate-ui/components/page-transition";
import { Outlet, type RouteObject } from "react-router";

export const routes: RouteObject[] = [
  {
    element: (
      <PageTransition>
        <Outlet />
      </PageTransition>
    ),
    children: [{ index: true, element: <HomePage /> }],
  },
];
