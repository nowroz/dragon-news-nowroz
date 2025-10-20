import { useEffect, useState } from "react";
import CategoryLink from "../categoryLink/CategoryLink";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    fetch("/categories.json")
      .then((response) => response.json())
      .then((result) => {
        setIsLoading(false);
        setCategories(result);
      });
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold text-base-content mb-5">
        All Categories
      </h2>
      {isLoading && <span className="loading loading-bars loading-xl"></span>}
      <ul className="flex flex-col gap-2">
        {categories.map((category) => (
          <CategoryLink
            key={category.id}
            path={`/category/${category.id}`}
            name={category.name}
          ></CategoryLink>
        ))}
      </ul>
    </div>
  );
};

export default Categories;
