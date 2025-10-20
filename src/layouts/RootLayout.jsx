import { Outlet, useNavigation } from "react-router";
import LatestNews from "../components/latestNews/LatestNews";
import Heading from "../components/heading/Heading";
import Navbar from "../components/navbar/Navbar";
import LeftAside from "../components/leftAside/LeftAside";
import RightAside from "../components/rightAside/RightAside";
import Loading from "../pages/Loading";

const RootLayout = () => {
  const navigation = useNavigation();

  return (
    <>
      <header className="pt-12 pb-16 flex flex-col gap-8">
        <Heading></Heading>
        <LatestNews></LatestNews>
        <Navbar></Navbar>
      </header>
      <main className="container mx-auto px-4 grid grid-cols-12 gap-6">
        <aside className="col-span-3">
          <LeftAside></LeftAside>
        </aside>
        <section className="col-span-6">
          {navigation.state === "loading" ? (
            <Loading></Loading>
          ) : (
            <Outlet></Outlet>
          )}
        </section>
        <aside className="col-span-3">
          <RightAside></RightAside>
        </aside>
      </main>
    </>
  );
};

export default RootLayout;
