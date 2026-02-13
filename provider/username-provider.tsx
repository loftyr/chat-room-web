"use client";

import { createContext, useContext } from "react";

type UsernameContextType = {
  username: string;
};

const UsernameContext = createContext<UsernameContextType>({
  username: "",
});

export const useUsername = () => useContext(UsernameContext);

export const UsernameProvider = ({
  username,
  children,
}: {
  username: string;
  children: React.ReactNode;
}) => {
  return (
    <UsernameContext.Provider value={{ username }}>
      {children}
    </UsernameContext.Provider>
  );
};
