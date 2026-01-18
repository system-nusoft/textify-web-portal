import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import {
  /*getIsLoggedIn, */ getUserRole,
} from "../store/selectors/entities/auth";
import PrivateRoutesConfig from "./private-route-config";
import MapAllowedRoutes from "./map-allowed-routes";
import { LocalStorageService } from "src/services/local-storage";
import { fetchLoginDataSuccess } from "src/store/slices/features/auth";

export function isArrayWithLength(arr: TArrayOfObjects) {
  return Array.isArray(arr) && arr.length;
}

export function getAllowedRoutes(routes: TObject, role: string) {
  return routes.filter(({ permission }: { permission: string[] }) => {
    if (!permission) return true;
    else if (!isArrayWithLength(permission)) return true;
    return permission.includes(role);
  });
}

const localStorageService = new LocalStorageService();

const PrivateRoutes = () => {
  const dispatch = useDispatch();

  const isLoggedIn = useSelector(
    (state: any) => state?.features?.login?.userData
  );

  const [userLoggedIn, setUserLoggedIn] = React.useState(false);


  const checkLoggedIn = async () => {

    const token = await localStorageService.fetch("authToken");
    const userData = await localStorageService.fetch("userData")

    if (token && userData) {

      dispatch(fetchLoginDataSuccess(JSON.parse(userData)))
      setUserLoggedIn(true);

    } else {

      setUserLoggedIn(false);
    }
  };

  useEffect(() => {
    checkLoggedIn()
  }, [])

  React.useEffect(() => {
    checkLoggedIn();
  }, [isLoggedIn]);

  let allowedRoutes = [];

  const userRole = useSelector(getUserRole);

  if (isLoggedIn && userLoggedIn)
    allowedRoutes = getAllowedRoutes(PrivateRoutesConfig, userRole);
  else return <Navigate to="/" />;

  return (
    <>
      <MapAllowedRoutes routes={allowedRoutes} basePath="/" isAddNotFound />
    </>
  );
};

export default PrivateRoutes;
