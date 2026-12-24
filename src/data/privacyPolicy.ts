import { EMAIL_FORM_ACTION, SUPPORT_EMAIL } from "../config/siteConfig";

/** Update this if you add analytics, a form, an email list or cookies. */
export const PRIVACY_POLICY = {
  updated: "December 24, 2026",
  intro: "This page explains what information is involved when you use the Kinsembly website or buy from us.",
  sections: [
    { title: "1. Browsing this site", text: `The site has no accounts, and we do not set cookies or run analytics. ${EMAIL_FORM_ACTION ? "The only form is the free guide sign-up described below. Your browser also remembers that you closed the sign-up box, so it is not shown again." : "It has no sign-up forms."} The free first step works in your browser: what you tick is not sent to us or saved.` },
    { title: "2. Services that receive technical data", text: "Our hosting provider may record technical details such as your IP address to deliver and protect the site. Fonts are loaded from Google Fonts, so Google receives your IP address and browser details when the page loads." },
    { title: "3. Buying a product", text: "Checkout is handled by Polar, our payment provider and Merchant of Record, under Polar's own privacy policy. We do not receive your full card details. We may receive order details such as your name, email address and what you bought, and we use them to deliver your files and support you." },
    { title: "4. Emailing us", text: "If you email us, we use your message and address to answer you. Please do not send health details, payment card details or passwords." },
    ...(EMAIL_FORM_ACTION ? [{ title: "5. Free guide emails", text: "If you ask for the free guide, your email address goes to MailerLite, our email service provider, which stores it and sends you the guide and follow-up emails, including emails about our product. You can unsubscribe with the link in any of those emails." }] : []),
    { title: EMAIL_FORM_ACTION ? "6. Your choices" : "5. Your choices", text: `You can ask what we hold about you, or ask us to correct or delete it, by writing to ${SUPPORT_EMAIL}. Some records may need to be kept for tax or legal reasons.` },
  ],
};
