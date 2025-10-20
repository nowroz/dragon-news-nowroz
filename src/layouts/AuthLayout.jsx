import { Outlet } from "react-router";
import Navbar from "../components/navbar/Navbar";

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-base-200">
      <header className="pt-12 pb-4">
        <Navbar></Navbar>
      </header>
      <main>
        <Outlet></Outlet>
      </main>
    </div>
  );
};

export default AuthLayout;
