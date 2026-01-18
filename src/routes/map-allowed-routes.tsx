import React, { memo } from "react";
import { Route, useMatch, Routes } from "react-router-dom";
import NotFound from "../components/not-found";

/*
 * This is the route utility component used for generating
 * routes and child routes it only requires routes array and basePath
 */

function MapAllowedRoutes({
  routes,
  basePath,
  isAddNotFound,
}: {
  routes: TObject;
  basePath: string;
  isAddNotFound: boolean;
}) {
  const match: any = useMatch(basePath);
  return (
    <Routes>
      {routes.map((route: TObject) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { path, component: Component, children, ...rest } = route;

        return (
          <Route {...rest} key={path} path={`${match?.path}${path}`}>
            <Component children={children} />
          </Route>
        );
      })}
      {isAddNotFound && (
        <Route>
          <NotFound />
        </Route>
      )}
    </Routes>
  );
}

export default memo(MapAllowedRoutes);
