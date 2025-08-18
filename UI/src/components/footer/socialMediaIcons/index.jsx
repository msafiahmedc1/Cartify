import { Facebook, Twitter, Instagram, Mail } from "lucide-react";

const SocialMediaIcons = () => {
  return (
    <div className="mt-8 flex gap-3">
      <a
        aria-label="Facebook"
        title="Facebook"
        className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-200"
      >
        <Facebook size={18} className="text-white" />
      </a>
      <a
        aria-label="Twitter"
        title="Twitter"
        className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-200"
      >
        <Twitter size={18} className="text-white" />
      </a>
      <a
        aria-label="Instagram"
        title="Instagram"
        className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-200"
      >
        <Instagram size={18} className="text-white" />
      </a>
      <a
        aria-label="Email"
        title="Email"
        className="p-2 rounded-lg hover:bg-white/10 transition-colors duration-200"
      >
        <Mail size={18} className="text-white" />
      </a>
    </div>
  );
};

export default SocialMediaIcons;
