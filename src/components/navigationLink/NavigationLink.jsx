import { NavLink } from "react-router";

const NavigationLink = ({ path, name }) => {
  return (
    <li>
      <NavLink className="text-lg font-normal text-accent-content" to={path}>
        {name}
      </NavLink>
    </li>
  );
};

export default NavigationLink;
