import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaStar } from "react-icons/fa";
import { IoEye } from "react-icons/io5";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    id,
    author,
    title,
    thumbnail_url: thumbnailURL,
    details,
    rating,
    total_view: totalView,
  } = news;

  const formattedDate = new Date(author["published_date"]).toLocaleDateString(
    "en-CA",
  );

  return (
    <div className="border border-base-300 rounded">
      <div className="rounded-t bg-base-200 px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={author.img} alt="" className="w-10 h-10 rounded-full" />
          <div className="flex flex-col gap-1">
            <h4 className="text-base font-semibold text-base-content">
              {author.name}
            </h4>
            <h5 className="text-sm font-normal text-accent-content">
              {formattedDate}
            </h5>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button>
            <CiBookmark size={24} color="#706F6F"></CiBookmark>
          </button>
          <button>
            <CiShare2 size={24} color="#706F6F"></CiShare2>
          </button>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-base-content mb-5">{title}</h3>
        <img className="w-full h-auto rounded mb-8" src={thumbnailURL} alt="" />
        <div className="flex flex-col gap-1">
          <p className="line-clamp-4 text-base font-normal text-accent-content">
            {details}
          </p>
          <Link
            to={`/news-details/${id}`}
            className="block text-base font-semibold bg-gradient-to-br from-[#FF8C47] to-[#F75B5F] bg-clip-text text-transparent mb-5"
          >
            Read More
          </Link>
        </div>
        <hr className="border-base-300 mb-5" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {Array.from({ length: rating.number }).map((_, index) => (
                <FaStar key={index} color="#FF8C47"></FaStar>
              ))}
            </div>
            <h4 className="text-base font-medium text-accent-content">
              {rating.number}
            </h4>
          </div>
          <div className="flex items-center gap-2">
            <IoEye color="#706F6F"></IoEye>
            <h4 className="text-base font-medium text-accent-content">
              {totalView}
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
