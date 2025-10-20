import CurrentDate from "../currentDate/CurrentDate";
import LatestNews from "../latestNews/LatestNews";
import TitleAndSubtitle from "../titleAndSubtitle/TitleAndSubtitle";

const Heading = () => {
  return (
    <section className="container mx-auto px-4 flex flex-col items-center gap-3">
      <TitleAndSubtitle></TitleAndSubtitle>
      <CurrentDate></CurrentDate>
    </section>
  );
};

export default Heading;
