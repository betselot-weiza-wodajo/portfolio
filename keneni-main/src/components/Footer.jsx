import { useState } from "react";
import { FiGithub, FiInstagram, FiFacebook } from "react-icons/fi";
import { siteConfig } from "../config/siteConfig";

const Footer = () => {
  const [activeModal, setActiveModal] = useState(null);

  const closeModal = () => setActiveModal(null);

  const modalTexts = {
    terms: `
Terms of Service

Welcome to ${siteConfig.name}'s portfolio. By accessing or using this website, you agree to comply with and be bound by these Terms of Service.

1. Use of Site: You may use this website for personal or professional purposes related to ${siteConfig.name}'s services.
2. Intellectual Property: All code, design, and content are owned by ${siteConfig.name} unless stated otherwise.
3. Liability: ${siteConfig.name} is not liable for any damages arising from the use of this site or linked content.
4. Changes: These terms may be updated at any time without prior notice.

If you do not agree with these terms, please discontinue use of this site.
    `,

    cookies: `
Cookie Policy

${siteConfig.name}'s website uses cookies to improve user experience.

1. What Are Cookies: Cookies are small data files stored on your device.
2. How We Use Cookies: They help understand visitor interactions, track performance, and enhance functionality.
3. Managing Cookies: You can disable cookies in your browser settings, though some features may not work properly.
4. Third-Party Cookies: Analytics and social media integrations may also use cookies in accordance with their own policies.
    `,

    privacy: `
Privacy Policy

Your privacy is important to ${siteConfig.name}.

1. Data Collection: Basic contact and analytic data is collected only when you submit a message or browse the site.
2. Use of Data: Data is used solely for communication, analytics, and portfolio improvement.
3. Data Sharing: ${siteConfig.name} does not sell or share your personal information with third parties.
4. Your Rights: You can request data deletion or access at any time by contacting her.
5. Security: Reasonable measures are taken to protect your data from unauthorized access.
    `,
  };

  const socialItems = [
    { name: "Facebook", href: siteConfig.socialLinks.facebook, Icon: FiFacebook },
    { name: "Instagram", href: siteConfig.socialLinks.instagram, Icon: FiInstagram },
    { name: "GitHub", href: siteConfig.socialLinks.github, Icon: FiGithub },
  ];

  return (
    <footer className="bg-black text-white py-16 px-6 mt-40 relative border-t border-pink-500/15">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Logo and description */}
          <a href="#home">
            <h2
              className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-rose-200 bg-clip-text text-transparent mb-6 md:mb-0"
            >
              {siteConfig.name}
            </h2>
          </a>

          {/* Social links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-pink-200">
              Follow her on social media:
            </h3>
            <div className="flex space-x-4">
              {socialItems.map((item) => {
                const SocialIcon = item.Icon;
                return (
                  <a
                    key={item.name}
                    className="text-pink-200/70 hover:text-pink-400 transition-colors"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} on ${item.name}`}
                  >
                    <SocialIcon className="w-5 h-6" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-pink-950/60 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mt-4">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button
              onClick={() => setActiveModal("terms")}
              className="text-gray-400 hover:text-pink-300 text-sm transition-colors"
            >
              Terms of Service
            </button>

            <button
              onClick={() => setActiveModal("cookies")}
              className="text-gray-400 hover:text-pink-300 text-sm transition-colors"
            >
              Cookie Policy
            </button>

            <button
              onClick={() => setActiveModal("privacy")}
              className="text-gray-400 hover:text-pink-300 text-sm transition-colors"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {activeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 px-4">
          <div className="bg-[#1b0714] border border-pink-500/20 text-gray-200 rounded-2xl shadow-2xl max-w-lg w-full p-6 relative overflow-y-auto max-h-[80vh]">
            <button
              className="absolute top-3 right-4 text-pink-200 hover:text-white text-lg"
              onClick={closeModal}
              aria-label="Close modal"
            >
              ✕
            </button>
            <div className="prose prose-invert max-w-none whitespace-pre-line">
              {modalTexts[activeModal]}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
