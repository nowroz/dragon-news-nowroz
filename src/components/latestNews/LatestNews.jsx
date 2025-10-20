import Marquee from "react-fast-marquee";

const LatestNews = () => {
  return (
    <section className="container mx-auto px-4">
      <div className="p-4 bg-base-200 flex justify-center items-center gap-5">
        <h3 className="bg-secondary px-6 py-2 text-xl font-medium text-base-100">
          Latest
        </h3>
        <Marquee pauseOnHover={true} speed={50}>
          <p className="text-lg font-semibold text-base-content">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt,
            velit! Quasi error aut nesciunt soluta ea assumenda debitis sunt
            optio?
          </p>
        </Marquee>
      </div>
    </section>
  );
};

export default LatestNews;
