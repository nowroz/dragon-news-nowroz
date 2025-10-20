import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { TiSocialFacebook } from "react-icons/ti";

const SocialLinks = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold text-base-content mb-5">
        Find Us On
      </h2>
      <div className="border border-base-300 rounded">
        <a className="p-4 flex items-center gap-3" href="https://facebook.com">
          <span className="bg-base-300 p-2 rounded-full">
            <TiSocialFacebook size={20} color="#3B599C"></TiSocialFacebook>
          </span>
          <span className="text-base font-medium text-accent-content">
            Facebook
          </span>
        </a>

        <a
          className="border-y border-base-300 p-4 flex items-center gap-3"
          href="https://facebook.com"
        >
          <span className="bg-base-300 p-2 rounded-full">
            <FaXTwitter size={20}></FaXTwitter>
          </span>
          <span className="text-base font-medium text-accent-content">
            Twitter
          </span>
        </a>

        <a className="p-4 flex items-center gap-3" href="https://facebook.com">
          <span className="bg-base-300 p-2 rounded-full">
            <FaInstagram size={20} color="red"></FaInstagram>
          </span>
          <span className="text-base font-medium text-accent-content">
            Instagram
          </span>
        </a>
      </div>
    </div>
  );
};

export default SocialLinks;
