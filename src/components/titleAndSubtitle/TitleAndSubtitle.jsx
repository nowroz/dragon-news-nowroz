import titleImg from "../../assets/title.png";

const TitleAndSubtitle = () => {
  return (
    <div className="flex flex-col items-center gap-5">
      <img src={titleImg} alt="" className="w-[50%] min-w-2xs" />
      <p className="text-lg font-normal text-accent-content">
        Journalism Without Fear or Favour
      </p>
    </div>
  );
};

export default TitleAndSubtitle;
