import { createContext, ReactElement, useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';

export enum AuthModalType {
  NONE = 'none',
  SIGN_IN = 'sign-in',
  SIGN_UP = 'sign-up',
  FORGOT_PASSWORD = 'forgot-password',
  CONFIRM_EMAIL = 'confirm-email',
  FINISH_SIGNING_UP = 'finish-signing-up',
  UPDATE_PASSWORD = 'update-password'
}

export type User = {
  firstName: string;
  lastName: string;
};

export type AuthModalState = {
  email?: string;
  code?: string;
  idToken?: string;
  firstName?: string;
  lastName?: string;
};

interface AuthenticationContextType {
  isUserLoggedIn: boolean;
  user: User | null;
  authModalState: AuthModalState;
  backButtonRoute: AuthModalType;
  authModalOpen: AuthModalType;
  login: (accessToken: string, idToken: string) => void;
  logout: () => void;
  setIsUserLoggedIn: (value: boolean) => void;
  setAuthModalOpen: (value: AuthModalType) => void;
  setBackButtonRoute: (route: AuthModalType) => void;
  setAuthModalState: (state: AuthModalState) => void;
}

const defaultContextValue: AuthenticationContextType = {
  isUserLoggedIn: false,
  backButtonRoute: AuthModalType.NONE,
  authModalOpen: AuthModalType.NONE,
  authModalState: {},
  user: null,
  setIsUserLoggedIn: () => {},
  setBackButtonRoute: () => {},
  login: () => {},
  logout: () => {},
  setAuthModalOpen: () => {},
  setAuthModalState: () => {}
};

export const AuthenticationContext = createContext<AuthenticationContextType>(defaultContextValue);

export const AuthenticationProvider = ({ children }: { children: ReactElement }) => {
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [backButtonRoute, setBackButtonRoute] = useState<AuthModalType>(AuthModalType.NONE);
  const [authModalOpen, setAuthModalOpen] = useState<AuthModalType>(AuthModalType.NONE);
  const [authModalState, setAuthModalState] = useState<AuthModalState>({});
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');
    const idToken = localStorage.getItem('idToken');

    if (!accessToken || !idToken) {
      return;
    }
    login(accessToken, idToken);
  }, []);

  const setUserFromIdToken = (idToken: string) => {
    const decoded: any = jwtDecode(idToken);
    const user = {
      firstName: decoded.given_name,
      lastName: decoded.family_name
    };
    setUser(user);
  };

  const login = (accessToken: string, idToken: string) => {
    setIsUserLoggedIn(true);
    setUserFromIdToken(idToken);
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('idToken', idToken);
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('idToken');
    setIsUserLoggedIn(false);
    setUser(null);
  };

  const value: AuthenticationContextType = {
    user,
    authModalOpen,
    authModalState,
    isUserLoggedIn,
    backButtonRoute,
    setBackButtonRoute,
    setIsUserLoggedIn,
    setAuthModalState,
    login,
    logout,
    setAuthModalOpen
  };

  return <AuthenticationContext.Provider value={value}>{children}</AuthenticationContext.Provider>;
};
