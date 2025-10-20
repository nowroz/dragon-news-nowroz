import QZone from "../qZone/QZone";
import SocialLinks from "../socialLinks/SocialLinks";
import SocialLogins from "../socialLogins/SocialLogins";

const RightAside = () => {
  return (
    <div className="sticky top-0 flex flex-col gap-8">
      <SocialLogins></SocialLogins>
      <SocialLinks></SocialLinks>
      <QZone></QZone>
    </div>
  );
};

export default RightAside;
