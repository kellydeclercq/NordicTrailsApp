import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";


export const useAuthorization = () => {
  const authorizationContext = useContext(AuthContext);

  if (!authorizationContext) {
    throw new Error(
      "authorizationContext must be wrapped in a AuthProvider",
    );
  }

  return authorizationContext;
};
