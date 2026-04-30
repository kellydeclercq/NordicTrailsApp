import { createContext, type PropsWithChildren } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
// import { trailAxios } from "../api/trailApi"; // Tijdelijk uitgezet voor de mock
import type { AuthContextProps, UserProfile } from "../types/Authorization";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextProps | null>(null);


//TODO backend aanspreken voor userprofile
const AuthProvider = ({ children }: PropsWithChildren) => {
  const queryClient = useQueryClient();

  // TODO: Straks uit Identity Server
  const userId = "user-123";

  const {
    data: user,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["userProfile", userId],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 200));

      // MOCK LOGICA:
      // Om te testen of je UI verandert na betaling, kun je dit tijdelijk checken:
      // (Dit simuleert dat de database nu op 'true' staat)
      const mockUser: UserProfile = {
        id: "user-123",
        userName: "NordicHiker99",
        email: "kelly@nordictrails.com",
        phoneNumber: "+32 470 12 34 56",
        payingMember: true, // Zet dit handmatig op true om de 'behaalde' staat te testen
        isAdmin: false,
      };

      return mockUser;

      /* Zodra backend klaar is:
      const response = await trailAxios.get<UserProfile>(`/user/${userId}/profile`);
      return response.data;
      */
    },
    enabled: !!userId,
  });

  
  const refreshUser = async () => {
    // Dit dwingt useQuery om de data opnieuw op te halen bij de API
    await refetch();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        refreshUser, // 3. Geef de functie mee aan de context
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;