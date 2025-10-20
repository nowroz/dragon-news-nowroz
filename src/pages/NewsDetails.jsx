import Heading from "../components/heading/Heading";
import NewsDetailsCard from "../components/newsDetailsCard/NewsDetailsCard";
import RightAside from "../components/rightAside/RightAside";

const NewsDetails = () => {
  return (
    <>
      <header className="pt-12 pb-16">
        <Heading></Heading>
      </header>
      <main className="container mx-auto px-4 grid grid-cols-12 gap-6">
        <section className="col-span-9">
          <NewsDetailsCard></NewsDetailsCard>
        </section>
        <aside className="col-start-10 col-span-3">
          <RightAside></RightAside>
        </aside>
      </main>
    </>
  );
};

export default NewsDetails;
