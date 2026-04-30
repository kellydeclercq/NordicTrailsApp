import { createContext, type PropsWithChildren } from "react";
import { useQuery } from "@tanstack/react-query";
// import { trailAxios } from "../api/trailApi"; // Tijdelijk uitgezet voor de mock
import type { AuthContextProps, UserProfile } from "../types/Authorization";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextProps | null>(null);

const AuthProvider = ({ children }: PropsWithChildren) => {
  // TODO: Straks komt dit ID uit de Identity Server token
  const userId = "user-123";

  // Haal de profielgegevens op
  const { data: user, isLoading } = useQuery({
    queryKey: ["userProfile", userId],
    queryFn: async () => {

      await new Promise((resolve) => setTimeout(resolve, 200));

      //nep-gebruiker 
      const mockUser: UserProfile = {
        id: "user-123",
        userName: "NordicHiker99",
        subscription: "Premium", 
        email: "kelly@nordictrails.com",
        phoneNumber: "+32 470 12 34 56",
        payingMember: true,
        isAdmin: false,
      };

      return mockUser;

      /* TODO: Zodra je C# backend klaar is, haal je de code hierboven weg
         en haal je deze regels uit commentaar: 
         
      const response = await trailAxios.get<UserProfile>(
        `/user/${userId}/profile`,
      );
      return response.data;
      */

    },
    enabled: !!userId, //wachten tot userId beschikbaar is voordat de query wordt uitgevoerd
  });

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user, // True als er een user object is
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
