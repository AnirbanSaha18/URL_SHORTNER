import { createRootRoute } from "@tanstack/react-router";
import  RootLayout  from "../App.jsx";
import { homePageRoute } from "./homepage";
import { dashboardRoute } from "./dashboard";
import { authRoute } from "./auth.route";
 export const rootRoute = createRootRoute({
    component: RootLayout
})
export const routeTree = rootRoute.addChildren([homePageRoute,dashboardRoute,authRoute]);