import { type IdTokenClaims } from "oidc-client-ts";

export interface UserProfile {
  id: string; // IdentityServer ID's zijn strings (GUIDs)
  displayName: string;
  email: string;
  phoneNumber: string;
  isPayingMember: boolean;
  isAdmin: boolean;
}


export interface AuthContextProps {
  user: UserProfile | undefined;
  isLoading: boolean;
  isAuthenticated: boolean;
  refreshUser: () => Promise<void>; 
}

export const checkHasRole = (profile: IdTokenClaims | undefined, roleName: string) => {
  if (!profile || !profile.role) return false;

 const roles = profile.role as string | string[];
 if (Array.isArray(roles)) {
   return roles.includes(roleName);
 }
  
  return profile.role === roleName;
};