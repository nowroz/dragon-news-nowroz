import { NavLink } from "react-router";

const CategoryLink = ({ path, name }) => {
  return (
    <li>
      <NavLink
        className={({ isActive, isPending }) =>
          isPending
            ? "block bg-base-300 rounded px-10 py-4 text-lg font-semibold text-neutral-content"
            : isActive
              ? "block bg-base-300 hover:bg-base-200 rounded px-10 py-4 text-lg font-semibold text-base-content"
              : "block bg-base-100 hover:bg-base-200 rounded px-10 py-4 text-lg font-medium text-neutral-content"
        }
        to={path}
      >
        {name}
      </NavLink>
    </li>
  );
};

export default CategoryLink;
