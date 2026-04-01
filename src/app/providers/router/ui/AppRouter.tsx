import { Routes, Route, type RouteObject } from "react-router-dom";
import type { ReactNode } from "react";

const renderRoutes = (routes: RouteObject[]): ReactNode =>
  routes.map(({ path, element, children }) => (
    <Route key={path} path={path} element={element}>
      {children && renderRoutes(children)}
    </Route>
  ));

interface AppRouterProps {
  routes: RouteObject[];
}

export const AppRouter = ({ routes }: AppRouterProps) => {
  return <Routes>{renderRoutes(routes)}</Routes>;
};
