import footerContact from "../../../../api/footerApi.json";

import { FaInstagram, FaXTwitter, FaLinkedin } from "react-icons/fa6";

export const Footer = () => {
  // mapping JSON icons to real react-icons
  const iconMap = {
    FaInstagram: <FaInstagram />,
    FaXTwitter: <FaXTwitter />,
    FaLinkedin: <FaLinkedin />,
  };

  return (
    <footer className="bg-black text-white p-6  ">
      <div className="container mx-auto text-center">
        {footerContact.map( (curData, index) => {
          const { icon, title, details, contact, socialMedia, copyright } =
            curData;

          return (
            <div key={index} className="space-y-4">
              {/* Icon + Title */}
              <div className="text-2xl font-bold">
                {icon} {title}
              </div>

              <p className="text-gray-300">{details}</p>

              {/* Contact */}
              <div>
                <p>Email: {contact.email}</p>
                <p>Phone: {contact.phone}</p>
              </div>

              {/* Social Media */}
              <div className="flex justify-center space-x-4 mt-3 text-2xl">
                {socialMedia.map((social, i) => (
                  <a
                    key={i}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-400 flex items-center space-x-1"
                  >
                    {iconMap[social.icon]}
                    <span className="text-sm">{social.platform}</span>
                  </a>
                ))}
              </div>

              {/* Copyright */}
              <p className="text-sm text-gray-400 mt-4">{copyright}</p>
            </div>
          );
        })}
      </div>
    </footer>
  );
};
