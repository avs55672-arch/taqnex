export type LegalSection = {
  heading: string;
  body?: string[];
  list?: string[];
};

export type LegalDocument = {
  slug: string;
  title: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
};

const updated = "20 December 2026";

export const privacyPolicy: LegalDocument = {
  slug: "privacy",
  title: "Privacy policy",
  summary: "How TAQNEX handles the information you share with us through this website, WhatsApp and email.",
  updated,
  sections: [
    {
      heading: "Who we are",
      body: [
        "TAQNEX is a social media marketing agency with an office in Islamabad, Pakistan. In this policy, \"we\", \"us\" and \"our\" mean TAQNEX. You can reach us at info@taqnex.com.",
      ],
    },
    {
      heading: "Information we collect",
      body: ["We only receive the information you choose to send us. This can include:"],
      list: ["Your name", "Email address", "Phone or WhatsApp number", "Business name or website", "The services you are interested in", "Anything you write in your message"],
    },
    {
      heading: "How the contact form works",
      body: [
        "The contact form on this website does not store or send your details to our servers. When you press \"Send on WhatsApp\", it opens WhatsApp with your details written as a message. Nothing is sent until you press send inside WhatsApp.",
        "Messages sent through WhatsApp are handled under WhatsApp's own privacy policy. Emails you send us are handled by our email provider.",
      ],
    },
    {
      heading: "How we use your information",
      list: ["Reply to your enquiry and book a strategy call", "Prepare a proposal or plan for your brand", "Deliver the services you hire us for", "Send updates about your project", "Keep records of our business communication"],
    },
    {
      heading: "Cookies and analytics",
      body: [
        "This website does not set its own cookies and does not use analytics or advertising trackers. Some third-party services may set cookies when you use them, as explained in our cookie policy.",
      ],
    },
    {
      heading: "Third-party services",
      body: [
        "Reels on this website play from Google Drive and Instagram. These players load only when you press play, and those services may collect data under their own policies. Our hosting provider may keep standard technical logs, such as IP address, browser type and time of visit, for security and performance.",
      ],
    },
    {
      heading: "Sharing your information",
      body: [
        "We do not sell your personal information. We share it only with the services we need to communicate with you and run our business, or when the law requires it.",
      ],
    },
    {
      heading: "How long we keep it",
      body: ["We keep enquiry messages for as long as we need them to respond and to keep business records. You can ask us to delete them at any time."],
    },
    {
      heading: "Your rights",
      body: ["You can ask us to:"],
      list: ["Show you the personal information we hold about you", "Correct anything that is wrong", "Delete your information", "Stop sending you marketing messages"],
    },
    {
      heading: "Children",
      body: ["This website is meant for businesses. It is not directed at children under 16, and we do not knowingly collect their information."],
    },
    {
      heading: "Changes to this policy",
      body: ["We may update this policy from time to time. The latest version is always on this page, with the date it was last updated."],
    },
    {
      heading: "Contact",
      body: ["For any privacy question or request, email info@taqnex.com or message us on WhatsApp."],
    },
  ],
};

export const termsOfUse: LegalDocument = {
  slug: "terms",
  title: "Terms of use",
  summary: "The rules for using the TAQNEX website and the content on it.",
  updated,
  sections: [
    {
      heading: "Using this website",
      body: [
        "By using this website you agree to these terms. If you do not agree, please do not use the website.",
      ],
    },
    {
      heading: "Information on this website",
      body: [
        "This website describes our services and shows examples of our work. It is general information, not an offer or a contract. Any work we do for you is covered by a separate written agreement or proposal.",
      ],
    },
    {
      heading: "Client work and results",
      body: [
        "Case studies, creatives, reels and ad dashboard screenshots are shown to illustrate work we have done for clients. Client names, logos and trademarks belong to their owners.",
        "Results such as followers, views, sales or cost per result are specific to those campaigns. They show what was achieved, not a promise of the same results for every brand.",
      ],
    },
    {
      heading: "Our content",
      body: [
        "The design, text and graphics of this website belong to TAQNEX, except client material and third-party content. You may not copy, republish or sell them without our written permission.",
      ],
    },
    {
      heading: "Acceptable use",
      list: ["Do not try to break, overload or gain unauthorised access to the website", "Do not use the website to send spam or harmful content", "Do not present our work or our clients' work as your own"],
    },
    {
      heading: "Third-party links and services",
      body: [
        "This website links to and embeds services such as WhatsApp, Instagram, Facebook and Google Drive. We do not control them and are not responsible for their content or policies.",
      ],
    },
    {
      heading: "No warranty",
      body: ["We work to keep this website accurate and available, but we provide it \"as is\" and cannot promise it will always be error-free or online."],
    },
    {
      heading: "Limitation of liability",
      body: ["To the extent the law allows, TAQNEX is not liable for any loss that comes from using this website or relying on its content."],
    },
    {
      heading: "Governing law",
      body: ["These terms are governed by the laws of Pakistan, and any dispute will be handled by the courts of Islamabad."],
    },
    {
      heading: "Changes and contact",
      body: ["We may update these terms from time to time. Questions about them can be sent to info@taqnex.com."],
    },
  ],
};

export const cookiePolicy: LegalDocument = {
  slug: "cookies",
  title: "Cookie policy",
  summary: "Which cookies this website uses, and when other services may set their own.",
  updated,
  sections: [
    {
      heading: "What cookies are",
      body: ["Cookies are small files a website stores in your browser to remember information about your visit."],
    },
    {
      heading: "Cookies we set",
      body: ["None. This website does not set its own cookies and does not use analytics, advertising or tracking tools."],
    },
    {
      heading: "Cookies from other services",
      body: ["Some features load content from other services, and those services may set their own cookies:"],
      list: [
        "Reels from Google Drive and Instagram, only after you press play",
        "WhatsApp, Instagram and Facebook, only when you follow a link to them",
      ],
    },
    {
      heading: "Managing cookies",
      body: ["You can block or delete cookies in your browser settings. The website works without them, though embedded reels may not play."],
    },
    {
      heading: "Contact",
      body: ["Questions about cookies can be sent to info@taqnex.com."],
    },
  ],
};
