import { Link } from "react-router";
import userIcon from "../../assets/user.png";
import navPaths from "../../navPaths/navPaths";
import NavigationLink from "../navigationLink/NavigationLink";
import { useContext } from "react";
import AuthContext from "../../contexts/AuthContext";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);

  const handleLogout = () => {
    signOutUser()
      .then(() => console.log("Successfully logged out."))
      .catch((error) => console.error(error));
  };

  const loginLink = (
    <Link
      to="/auth/login"
      className="bg-primary px-12 py-2 text-xl font-semibold text-white cursor-pointer hover:bg-neutral-600 active:scale-[98%]"
    >
      Login
    </Link>
  );

  const logoutButton = (
    <button
      onClick={handleLogout}
      type="button"
      className="bg-primary px-12 py-2 text-xl font-semibold text-white cursor-pointer hover:bg-neutral-600 active:scale-[98%]"
    >
      Logout
    </button>
  );

  return (
    <nav className="container mx-auto px-4">
      <div className="grid grid-cols-3 items-center">
        <h4 className="text-lg font-medium text-base-content">
          {user && user.email}
        </h4>
        <ul className="col-start-2 flex justify-center items-center gap-8">
          {navPaths.map((navPath) => (
            <NavigationLink
              key={navPath.id}
              path={navPath.path}
              name={navPath.name}
            ></NavigationLink>
          ))}
        </ul>
        <div className="flex justify-end items-center gap-4">
          <img
            className="w-10 h-auto"
            src={user ? user.photoURL : userIcon}
            alt=""
          />
          {user ? logoutButton : loginLink}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
