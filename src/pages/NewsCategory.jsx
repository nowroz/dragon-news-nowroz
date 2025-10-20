import { useLoaderData, useParams } from "react-router";
import NewsCard from "../components/newsCard/NewsCard";

const NewsCategory = () => {
  const { id } = useParams();
  const allNews = useLoaderData();

  const categoryID = parseInt(id);

  let selectedNewsCategory;

  switch (categoryID) {
    case 0:
      selectedNewsCategory = allNews;
      break;
    case 1:
      selectedNewsCategory = allNews.filter(
        (news) => news.others.is_today_pick,
      );
      break;
    default:
      selectedNewsCategory = allNews.filter(
        (news) => news.category_id === categoryID,
      );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-base-content mb-5">
        Total{" "}
        <span className="text-secondary">{selectedNewsCategory.length}</span>{" "}
        news found
      </h2>
      <div className="flex flex-col gap-8">
        {selectedNewsCategory.map((news) => (
          <NewsCard key={news.id} news={news}></NewsCard>
        ))}
      </div>
    </div>
  );
};

export default NewsCategory;
