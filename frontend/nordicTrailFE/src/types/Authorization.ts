export interface UserProfile {
  id: string; // IdentityServer ID's zijn strings (GUIDs)
  userName: string;
  subscription: string;
  email: string;
  phoneNumber: string;
  payingMember: boolean;
  isAdmin: boolean;
}


export interface AuthContextProps {
  user: UserProfile | undefined;
  isLoading: boolean;
  isAuthenticated: boolean;
}