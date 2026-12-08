export type LegalDoc = {
  title: string;
  sections: { heading: string; body?: string[]; list?: string[] }[];
};

export const privacy: LegalDoc = {
  title: "Privacy Policy",
  sections: [
    {
      heading: "1. Information We Collect",
      body: [
        "We may collect basic personal details such as your name, email, preferences, and usage activity when you sign up or use our platform. Some of this information helps us improve our services and tailor your experience.",
      ],
    },
    {
      heading: "2. How We Use Your Information",
      body: [
        "Your data is primarily used to provide, maintain, and enhance our services. This may include sending updates, analyzing usage patterns, or improving user experience.",
        "From time to time, we may use anonymized and aggregated data to help improve the performance of our AI systems. This data does not contain personally identifiable information and is handled with strict care.",
      ],
    },
    {
      heading: "3. Data Sharing",
      body: [
        "We do not sell your personal information. We may share limited information with trusted partners or service providers who help us operate our platform, always under strict confidentiality agreements.",
      ],
    },
    {
      heading: "4. Data Protection",
      body: [
        "We take data protection seriously and implement technical and organizational measures to secure your information from unauthorized access or misuse.",
      ],
    },
    {
      heading: "5. Your Choices",
      body: [
        "You can request access to, correction of, or deletion of your personal data by contacting us. Certain requests may impact your ability to use the platform.",
      ],
    },
    {
      heading: "6. Policy Updates",
      body: [
        "This policy may be updated from time to time. Continued use of our services after changes means you accept the updated terms.",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  title: "Terms of Service",
  sections: [
    {
      heading: "1. Acceptance of Terms",
      body: [
        "By accessing or using Lunar Finis, you agree to comply with and be bound by these Terms and Conditions. If you do not agree, please do not use our services.",
      ],
    },
    {
      heading: "2. Eligibility",
      body: [
        "You must be at least 18 years old and legally capable of entering into binding contracts to use our platform.",
      ],
    },
    {
      heading: "3. Services Offered",
      body: [
        "Lunar Finis offers AI-driven stock portfolio suggestions and investment strategies. These are not financial or investment advice. All decisions are solely your responsibility.",
      ],
    },
    {
      heading: "4. Account Registration",
      body: [
        "To access our services, you may be required to register and provide accurate, complete information. You are responsible for maintaining the confidentiality of your account.",
      ],
    },
    {
      heading: "5. User Responsibilities",
      list: [
        "You agree to use our services lawfully and not for any unauthorized or illegal activity.",
        "You will not redistribute or misuse any proprietary information, tools, or models provided by Lunar Finis.",
      ],
    },
    {
      heading: "6. Intellectual Property",
      body: [
        "All content, tools, models, and software on Lunar Finis are the property of Lunar Finis Pvt. Ltd. and are protected by intellectual property laws. You may not copy, modify, distribute, or reverse-engineer any part of our service.",
      ],
    },
    {
      heading: "7. Risk Disclaimer",
      body: [
        "Investments in the stock market are subject to market risks. Past performance is not indicative of future returns. Lunar Finis does not guarantee profits or prevent losses.",
      ],
    },
    {
      heading: "8. Privacy",
      body: [
        "We value your privacy. Please refer to our Privacy Policy for information on how we collect, use, and protect your data.",
      ],
    },
    {
      heading: "9. Termination",
      body: [
        "We reserve the right to suspend or terminate your access to Lunar Finis at our discretion, without prior notice, for violation of these terms or misuse of the platform.",
      ],
    },
    {
      heading: "10. Limitation of Liability",
      body: [
        "Lunar Finis shall not be liable for any direct, indirect, incidental, or consequential losses arising out of your use of the service.",
      ],
    },
    {
      heading: "11. Changes to Terms",
      body: [
        "We may update these Terms at any time. Continued use of the platform after changes are made constitutes your acceptance of the new terms.",
      ],
    },
    {
      heading: "12. Governing Law",
      body: [
        "These Terms shall be governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of Mumbai.",
      ],
    },
  ],
};