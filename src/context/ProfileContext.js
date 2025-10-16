import React, { createContext, useState, useContext } from 'react';

const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState({
    name: 'NG DUNG',
    bio: 'React Native Developer',
    avatar: 'https://tse4.mm.bing.net/th/id/OIP.I9rTRs_kmFX1fzKeU3v8EAHaHa?pid=Api&P=0&h=220',
  });

  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => useContext(ProfileContext);
