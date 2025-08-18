import Description from "./description";
import QuickLinks from "./quickLinks";
import Support from "./support";
import Resources from "./resources";
import SocialMediaIcons from "./socialMediaIcons";
import BottomBar from "./bottomBar";
import Logo from "../logo";

const Footer = () => {
  return (
    <footer
      className="text-white px-6"
      style={{ background: "linear-gradient(135deg, #1e3c72, #2a5298)" }}
    >
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <Description />
          </div>
          <QuickLinks />
          <Support />
          <Resources />
        </div>
        <SocialMediaIcons />
      </div>
      <BottomBar />
    </footer>
  );
};

export default Footer;
