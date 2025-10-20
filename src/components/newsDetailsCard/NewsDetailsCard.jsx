import { FaArrowLeft } from "react-icons/fa";
import { Link, useLoaderData, useParams } from "react-router";

const NewsDetailsCard = () => {
  const allNews = useLoaderData();
  const { id } = useParams();

  const selectedNews = allNews.find((news) => news.id === id);

  const {
    category_id: categoryId,
    title,
    details,
    thumbnail_url: thumbnailURL,
  } = selectedNews;

  return (
    <div>
      <h2 className="text-xl font-semibold text-base-content mb-5">
        Dragon News
      </h2>
      <div className="border border-base-300 rounded p-8">
        <img className="w-full h-auto rounded mb-5" src={thumbnailURL} alt="" />
        <h3 className="text-2xl font-bold text-base-content mb-5">{title}</h3>
        <p className="text-base font-normal text-accent-content mb-8">
          {details}
        </p>
        <Link to={`/category/${categoryId}`} className="btn btn-secondary">
          <FaArrowLeft></FaArrowLeft> All news in this category
        </Link>
      </div>
    </div>
  );
};

export default NewsDetailsCard;
