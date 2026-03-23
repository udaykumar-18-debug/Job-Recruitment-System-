import React, { createContext, useState } from 'react';

export const UserContext = createContext();

const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const loginUser = (email) => {
        setUser({ email });
    };

    return (
        <UserContext.Provider value={{ user, loginUser }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserProvider;
