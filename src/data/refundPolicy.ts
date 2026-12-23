import { SUPPORT_EMAIL } from "../config/siteConfig";

export const REFUND_POLICY = {
  updated: "December 23, 2026",
  intro: "Kinsembly products are digital downloads, including PDF workbooks, editable documents, scripts and spreadsheets. No physical products are shipped.",
  sections: [
    {
      title: "1. Refund requests",
      paragraphs: [
        "If you are not satisfied with your purchase, you may submit a refund request within 10 days of the purchase date.",
        "Refund requests are reviewed and processed through Polar, our payment provider and Merchant of Record. Refunds are evaluated according to Polar's applicable terms, the circumstances of the request and applicable consumer protection laws. A request does not automatically guarantee approval.",
      ],
    },
    {
      title: "2. Download and technical problems",
      paragraphs: [
        "If you cannot access your files, receive an incomplete download or discover a file is defective, please contact us so we can help resolve the problem.",
        "Where possible, we will provide a working replacement file or help restore access. If the problem cannot reasonably be resolved, you may request a refund through Polar.",
      ],
    },
    {
      title: "3. Duplicate or incorrect purchases",
      paragraphs: [
        "If you are charged more than once for the same product or purchase a product in error, contact Polar using the support information provided with your purchase. We will cooperate in resolving the issue.",
      ],
    },
    {
      title: "4. Important limitations",
      paragraphs: [
        "Kinsembly products are practical planning and coordination resources. They do not guarantee that family members will participate, agree to responsibilities or change their behaviour.",
        "A purchase is not refundable solely because a family situation does not improve or because the customer chooses not to use the materials. This does not limit any refund rights provided by applicable law.",
      ],
    },
    {
      title: "5. Your statutory rights",
      paragraphs: [
        "Nothing in this policy removes or limits consumer rights that cannot legally be excluded under the laws applicable to your purchase.",
      ],
    },
    {
      title: "6. How to request help",
      paragraphs: [
        "For payment and refund requests, use the support or purchase-management options provided by Polar with your order.",
        `For problems with the downloaded files, contact Kinsembly at ${SUPPORT_EMAIL}.`,
        "Please include your order reference when requesting assistance. Never send passwords, payment card details or sensitive personal information.",
      ],
    },
  ],
};
