// Central site configuration for Betselot's portfolio.
// Update her social links and EmailJS credentials in this single file.

export const siteConfig = {
  name: "Betselot",
  initial: "B",
  pronouns: "she/her",

  // Replace these placeholder URLs with Betselot's real social profile links.
  socialLinks: {
    facebook: "https://www.facebook.com/YOUR_FACEBOOK_USERNAME",
    instagram: "https://www.instagram.com/YOUR_INSTAGRAM_USERNAME",
    github: "https://github.com/YOUR_GITHUB_USERNAME",
  },

  // EmailJS settings for the "Hire Me" contact form (https://www.emailjs.com/).
  // Create an EmailJS account with Betselot's email, add an Email Service + Template,
  // and paste the Service ID, Template ID, and Public Key below.
  emailjs: {
    serviceId: "YOUR_EMAILJS_SERVICE_ID",
    templateId: "YOUR_EMAILJS_TEMPLATE_ID",
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
  },
};
