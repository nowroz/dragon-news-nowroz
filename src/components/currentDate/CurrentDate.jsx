import { format } from "date-fns";

const CurrentDate = () => {
  const todayDate = new Date();

  return (
    <section className="text-center">
      <p className="text-xl font-medium text-accent-content">
        <span className="text-base-content">{format(todayDate, "EEEE, ")}</span>
        {format(todayDate, "MMMM dd, yyyy")}
      </p>
    </section>
  );
};

export default CurrentDate;
