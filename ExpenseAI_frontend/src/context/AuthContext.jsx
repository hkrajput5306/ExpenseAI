import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  login,
  register,
  logout
} from "../services/authService";

import {
  getToken,
  getUser
} from "../services/tokenService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

      const token = getToken();
      const storedUser = getUser();

      if (token && storedUser) {

          setUser({
              ...storedUser,
              authenticated: true
          });

      }

      setLoading(false);

  }, []);

  const loginUser = async (credentials) => {

    const response = await login(credentials);


    if (response.success) {


        // Save JWT token
        localStorage.setItem(
            "expenseai_token",
            response.data.token
        );


        setUser({

            fullName: response.data.fullName,

            email: response.data.email,

            authenticated: true

        });


    }


    return response;
  };

  const registerUser = async (userData) => {

      return await register(userData);

  };

  const logoutUser = () => {

      logout();

      setUser(null);

  };

  return (
      <AuthContext.Provider
          value={{
              user,
              loading,
              loginUser,
              registerUser,
              logoutUser,
              isAuthenticated: !!user
          }}
      >
          {children}
      </AuthContext.Provider>
  );

};

export const useAuth = () => useContext(AuthContext);