import { useAuth } from "../context/AuthContext";

const AuthStatus = () => {
  const { isLoggedIn, login, logout } = useAuth();

  return (
    <div className="text-center">
      {isLoggedIn ? (
        <>
          <h1 className="text-2xl font-bold mb-4">Welcome, User!</h1>
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <h1 className="text-2xl font-bold mb-4">Please log in.</h1>
          <button
            onClick={login}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Login
          </button>
        </>
      )}
    </div>
  );
};

export default AuthStatus;
