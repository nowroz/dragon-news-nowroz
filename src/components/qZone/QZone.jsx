import swimmingImg from "../../assets/swimming.png";
import classImg from "../../assets/class.png";
import playgroundImg from "../../assets/playground.png";

const QZone = () => {
  return (
    <div className="bg-base-200 p-4">
      <h2 className="text-xl font-semibold text-base-content mb-5">Q-Zone</h2>
      <div className="flex flex-col gap-4">
        <img className="w-full h-auto" src={swimmingImg} alt="" />
        <img className="w-full h-auto" src={classImg} alt="" />
        <img className="w-full h-auto" src={playgroundImg} alt="" />
      </div>
    </div>
  );
};

export default QZone;
