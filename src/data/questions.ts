import type { Question } from '../types';

export const WEEK_TITLES: Record<number, string> = {
  "1": "مفهوم الأعمال الإلكترونية والتجارة الإلكترونية",
  "2": "بيئة الأعمال الجديدة: الفرص والتهديدات",
  "3": "كيف تغيّر الأعمال الإلكترونية أسلوب ممارسة الأعمال",
  "4": "أنواع ومجالات الأعمال الإلكترونية",
  "5": "البنية التحتية التكنولوجية للأعمال الإلكترونية",
  "6": "أمن المعاملات الإلكترونية وأنظمة الدفع",
  "7": "نماذج الأعمال في التجارة الإلكترونية",
  "8": "دراسات حالة لمؤسسات إلكترونية رائدة",
  "9": "الأسواق الإلكترونية والتجزئة الإلكترونية",
  "10": "سلوك المستهلك الإلكتروني"
};

export const WEEK_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

export const QUESTIONS: Question[] = [
  {
    "id": "W1-TB-MCQ-1",
    "week": 1,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 1",
    "part": "MCQ",
    "num": 1,
    "text": "What is the key distinction between electronic commerce and electronic business regarding their scope and relationship?",
    "options": {
      "A": "Electronic commerce is a transactional component contained within the broader scope of electronic business.",
      "B": "Electronic business manages external customer interactions, while electronic commerce manages internal accounting.",
      "C": "Electronic commerce and electronic business are completely interchangeable terms describing online sales.",
      "D": "Electronic business is a subset of electronic commerce specifically. focused on internal sales channels."
    },
    "correct": "A"
  },
  {
    "id": "W1-TB-MCQ-2",
    "week": 1,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 1",
    "part": "MCQ",
    "num": 2,
    "text": "Which driver of the shift to electronic operations is noted for producing a compounding capability over time?",
    "options": {
      "A": "Competitive pressure",
      "B": "Globalisation",
      "C": "Data availability",
      "D": "Falling cost of computing and communication"
    },
    "correct": "C"
  },
  {
    "id": "W1-TB-MCQ-3",
    "week": 1,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 1",
    "part": "MCQ",
    "num": 3,
    "text": "According to the source material, where do the largest and least visible cost savings typically occur within an electronic business?",
    "options": {
      "A": "Electronic storefronts",
      "B": "Electronic procurement",
      "C": "Digital marketing channels",
      "D": "Customer self-service portals"
    },
    "correct": "B"
  },
  {
    "id": "W1-TB-MCQ-4",
    "week": 1,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 1",
    "part": "MCQ",
    "num": 4,
    "text": "What operational risk arises when a fully integrated electronic process encounters a system failure?",
    "options": {
      "A": "Operations continue seamlessly across departments using local cache data.",
      "B": "Operations degrade gracefully by executing workflows at a slower human pace.",
      "C": "Operations halt entirely because there is no manual fallback remaining.",
      "D": "Systems automatically revert to printing orders for paper processing without delay."
    },
    "correct": "C"
  },
  {
    "id": "W1-TB-MCQ-5",
    "week": 1,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 1",
    "part": "MCQ",
    "num": 5,
    "text": "What key question evaluates whether an initiative is a genuine transformation rather than merely adding a channel?",
    "options": {
      "A": "Are web orders printed so staff can manually re-key them into central accounting software?",
      "B": "Has a separate standalone department been created to process online orders?",
      "C": "What manual work or redundant handoffs does the initiative remove across systems?",
      "D": "How much additional online revenue does the new website generate in its first quarter?"
    },
    "correct": "C"
  },
  {
    "id": "W1-TB-TF-1",
    "week": 1,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 1",
    "part": "TF",
    "num": 1,
    "text": "Customer service standards in electronic operations are set by industry-specific competitors rather than general digital experiences.",
    "correct": "F"
  },
  {
    "id": "W1-TB-TF-2",
    "week": 1,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 1",
    "part": "TF",
    "num": 2,
    "text": "Automating individual departments in isolation while retaining manual handoffs between them reduces overall operational costs.",
    "correct": "F"
  },
  {
    "id": "W1-TB-TF-3",
    "week": 1,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 1",
    "part": "TF",
    "num": 3,
    "text": "Judging an electronic business initiative solely by online revenue can lead an organization to conclude it failed despite substantial internal efficiencies",
    "correct": "T"
  },
  {
    "id": "W1-TB-TF-4",
    "week": 1,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 1",
    "part": "TF",
    "num": 4,
    "text": "Physical costs such as product delivery and returns handling automatically decrease as software technology becomes cheaper.",
    "correct": "F"
  },
  {
    "id": "W1-TB-TF-5",
    "week": 1,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 1",
    "part": "TF",
    "num": 5,
    "text": "In a genuine electronic business transformation, core processes are redesigned around new capabilities rather than remaining unchanged behind a new channel.",
    "correct": "T"
  },
  {
    "id": "W1-WTB-TF-1",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 1,
    "text": "Electronic commerce is a component of electronic business.",
    "correct": "T"
  },
  {
    "id": "W1-WTB-TF-2",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 2,
    "text": "A website alone automatically transforms a business into an electronic business.",
    "correct": "F"
  },
  {
    "id": "W1-WTB-TF-3",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 3,
    "text": "Electronic business includes internal organizational activities.",
    "correct": "T"
  },
  {
    "id": "W1-WTB-TF-4",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 4,
    "text": "Electronic commerce is concerned mainly with buying and selling electronically.",
    "correct": "T"
  },
  {
    "id": "W1-WTB-TF-5",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 5,
    "text": "Electronic procurement is part of electronic business.",
    "correct": "T"
  },
  {
    "id": "W1-WTB-TF-6",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 6,
    "text": "Electronic business only concerns customer-facing activities.",
    "correct": "F"
  },
  {
    "id": "W1-WTB-TF-7",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 7,
    "text": "Electronic operation can produce useful data about customer behavior.",
    "correct": "T"
  },
  {
    "id": "W1-WTB-TF-8",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 8,
    "text": "Price transparency can put pressure on sellers' margins.",
    "correct": "T"
  },
  {
    "id": "W1-WTB-TF-9",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 9,
    "text": "Electronic markets have eliminated all intermediaries.",
    "correct": "F"
  },
  {
    "id": "W1-WTB-TF-10",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 10,
    "text": "Delivery and returns remain physical costs.",
    "correct": "T"
  },
  {
    "id": "W1-WTB-TF-11",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 11,
    "text": "An integrated electronic process always degrades gracefully when systems fail.",
    "correct": "F"
  },
  {
    "id": "W1-WTB-TF-12",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 12,
    "text": "Adding a new electronic channel always means genuine transformation.",
    "correct": "F"
  },
  {
    "id": "W1-WTB-TF-13",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 13,
    "text": "Transformation may redesign processes and connect systems",
    "correct": "T"
  },
  {
    "id": "W1-WTB-TF-14",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 14,
    "text": "Measuring online revenue alone can hide internal benefits.",
    "correct": "T"
  },
  {
    "id": "W1-WTB-TF-15",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "TF",
    "num": 15,
    "text": "An initiative that removes no work may add cost instead of capability.",
    "correct": "T"
  },
  {
    "id": "W1-WTB-MCQ-1",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 1,
    "text": "What is electronic commerce?",
    "options": {
      "A": "All organizational activity",
      "B": "Buying and selling conducted electronically",
      "C": "Only internal operations",
      "D": "Employee training"
    },
    "correct": "B"
  },
  {
    "id": "W1-WTB-MCQ-2",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 2,
    "text": "Electronic business is broader because it includes:",
    "options": {
      "A": "Only online sales",
      "B": "Only advertising",
      "C": "All organizational activity",
      "D": "Only payment"
    },
    "correct": "C"
  },
  {
    "id": "W1-WTB-MCQ-3",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 3,
    "text": "A website whose orders are printed and re-keyed mainly:",
    "options": {
      "A": "Removes all work",
      "B": "Adds work and a channel",
      "C": "Eliminates inventory",
      "D": "Changes accounting automatically"
    },
    "correct": "B"
  },
  {
    "id": "W1-WTB-MCQ-4",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 4,
    "text": "Which is an electronic business activity?",
    "options": {
      "A": "Manual filing only",
      "B": "Electronic procurement",
      "C": "Only store decoration",
      "D": "Office cleaning"
    },
    "correct": "B"
  },
  {
    "id": "W1-WTB-MCQ-5",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 5,
    "text": "A major internal benefit of electronic operation is:",
    "options": {
      "A": "More paperwork",
      "B": "Lower transaction cost",
      "C": "Less information",
      "D": "More manual handoffs"
    },
    "correct": "B"
  },
  {
    "id": "W1-WTB-MCQ-6",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 6,
    "text": "Electronic operation can produce data about:",
    "options": {
      "A": "Only salaries",
      "B": "Views, searches and abandonment",
      "C": "Only taxes",
      "D": "Only physical stock"
    },
    "correct": "B"
  },
  {
    "id": "W1-WTB-MCQ-7",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 7,
    "text": "Price transparency generally:",
    "options": {
      "A": "Helps customers compare and can compress margins",
      "B": "Hides prices",
      "C": "Stops comparison",
      "D": "Always raises margins"
    },
    "correct": "A"
  },
  {
    "id": "W1-WTB-MCQ-8",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 8,
    "text": "Electronic markets have generally:",
    "options": {
      "A": "Removed every intermediary",
      "B": "Replaced some intermediaries with new ones",
      "C": "Ended logistics",
      "D": "Removed payment providers"
    },
    "correct": "B"
  },
  {
    "id": "W1-WTB-MCQ-9",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 9,
    "text": "Which remains a physical cost?",
    "options": {
      "A": "Search",
      "B": "Delivery",
      "C": "Online comparison",
      "D": "Digital advertising"
    },
    "correct": "B"
  },
  {
    "id": "W1-WTB-MCQ-10",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 10,
    "text": "A manual process often:",
    "options": {
      "A": "Stops completely after a small error",
      "B": "Can degrade more gradually",
      "C": "Requires no staff",
      "D": "Has no fallback"
    },
    "correct": "B"
  },
  {
    "id": "W1-WTB-MCQ-11",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 11,
    "text": "What is the practical test for transformation?",
    "options": {
      "A": "How attractive the website looks",
      "B": "What work the initiative removes",
      "C": "How many colors it uses",
      "D": "How many pages it has"
    },
    "correct": "B"
  },
  {
    "id": "W1-WTB-MCQ-12",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 12,
    "text": "Measuring online revenue alone can hide:",
    "options": {
      "A": "Lower costs and shorter cycles",
      "B": "The website address",
      "C": "Customer names",
      "D": "Product colors"
    },
    "correct": "A"
  },
  {
    "id": "W1-WTB-MCQ-13",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 13,
    "text": "Which is a limitation of electronic operation?",
    "options": {
      "A": "Security exposure",
      "B": "Unlimited trust",
      "C": "Zero logistics cost",
      "D": "No returns"
    },
    "correct": "A"
  },
  {
    "id": "W1-WTB-MCQ-14",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 14,
    "text": "Electronic commerce and electronic business are:",
    "options": {
      "A": "Identical terms",
      "B": "Unrelated",
      "C": "Related but not interchangeable",
      "D": "Opposites"
    },
    "correct": "C"
  },
  {
    "id": "W1-WTB-MCQ-15",
    "week": 1,
    "sourceType": "WTB",
    "sourceLabel": "Week 1 Test Bank",
    "part": "MCQ",
    "num": 15,
    "text": "What often creates the largest invisible savings?",
    "options": {
      "A": "Internal process improvement",
      "B": "More banners",
      "C": "More office space",
      "D": "More paper forms"
    },
    "correct": "A"
  },
  {
    "id": "W2-TB-MCQ-1",
    "week": 2,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 2",
    "part": "MCQ",
    "num": 1,
    "text": "How has information asymmetry shifted between sellers and buyers in the new competitive environment?",
    "options": {
      "A": "Information asymmetry is now preserved exclusively through geographic protection.",
      "B": "Information asymmetry has been eliminated entirely across all business sectors.",
      "C": "Buyers may now know as much as or more than sellers about specifications, prices, and alternatives.",
      "D": "Sellers now hold exclusive knowledge about product specifications and market pricing."
    },
    "correct": "C"
  },
  {
    "id": "W2-TB-MCQ-2",
    "week": 2,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 2",
    "part": "MCQ",
    "num": 2,
    "text": "What represents the most important new barrier to entry in the electronic business environment?",
    "options": {
      "A": "Longer development cycles needed to imitate technical features introduced by market leaders.",
      "B": "Government regulations restricting software adaptation and direct supplier contact.",
      "C": "The high capital required to construct physical premises and local distribution centers.",
      "D": "Network effects, where leading platforms become progressively harder to displace as their user base grows."
    },
    "correct": "D"
  },
  {
    "id": "W2-TB-MCQ-3",
    "week": 2,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 2",
    "part": "MCQ",
    "num": 3,
    "text": "Which source of competitive advantage has a 'very short' durability because it can be imitated rapidly?",
    "options": {
      "A": "Brand and trust",
      "B": "A superior process",
      "C": "A technical feature",
      "D": "Accumulated operational data"
    },
    "correct": "C"
  },
  {
    "id": "W2-TB-MCQ-4",
    "week": 2,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 2",
    "part": "MCQ",
    "num": 4,
    "text": "How does mass customisation alter the traditional trade-off between production cost and variety?",
    "options": {
      "A": "It increases transaction and coordination costs while keeping offerings identical.",
      "B": "It enables individual specifications to be produced at near-standard costs.",
      "C": "It eliminates variety to lower standard manufacturing expenses.",
      "D": "It forces companies to rely on platform intermediaries to handle product customization."
    },
    "correct": "B"
  },
  {
    "id": "W2-TB-MCQ-5",
    "week": 2,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 2",
    "part": "MCQ",
    "num": 5,
    "text": "Why is substitution considered a threat that is particularly difficult to anticipate?",
    "options": {
      "A": "It only occurs when suppliers directly bypass distributors to sell to end users.",
      "B": "It requires substantial legacy costs to implement effectively.",
      "C": "It relies on established firms lowering their prices below sustainable operational margins.",
      "D": "It originates outside the monitored industry and meets customer needs through an entirely different route."
    },
    "correct": "D"
  },
  {
    "id": "W2-TB-TF-1",
    "week": 2,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 2",
    "part": "TF",
    "num": 1,
    "text": "Scale has ceased to matter in the new business environment.",
    "correct": "F"
  },
  {
    "id": "W2-TB-TF-2",
    "week": 2,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 2",
    "part": "TF",
    "num": 2,
    "text": "When a manufacturer engages in direct selling, the captured margin is free of additional operational tasks.",
    "correct": "F"
  },
  {
    "id": "W2-TB-TF-3",
    "week": 2,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 2",
    "part": "TF",
    "num": 3,
    "text": "Operational data accumulated by an organization over time cannot be directly purchased by a competitor.",
    "correct": "T"
  },
  {
    "id": "W2-TB-TF-4",
    "week": 2,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 2",
    "part": "TF",
    "num": 4,
    "text": "A platform intermediary represents a threat even if a firm maintains its original sales volume through the platform.",
    "correct": "T"
  },
  {
    "id": "W2-TB-TF-5",
    "week": 2,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 2",
    "part": "TF",
    "num": 5,
    "text": "What an entrant unburdened by legacy costs would do differently provides deep insight into an organization's required evolution.",
    "correct": "T"
  },
  {
    "id": "W2-WTB-TF-1",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 1,
    "text": "Barriers to entry have fallen substantially in many sectors.",
    "correct": "T"
  },
  {
    "id": "W2-WTB-TF-2",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 2,
    "text": "Geographic distance protects local firms as strongly as before.",
    "correct": "F"
  },
  {
    "id": "W2-WTB-TF-3",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 3,
    "text": "Buyers can often access more information than they could in the past.",
    "correct": "T"
  },
  {
    "id": "W2-WTB-TF-4",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 4,
    "text": "Scale is never useful in electronic markets.",
    "correct": "F"
  },
  {
    "id": "W2-WTB-TF-5",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 5,
    "text": "Speed of imitation can be much faster in electronic markets.",
    "correct": "T"
  },
  {
    "id": "W2-WTB-TF-6",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 6,
    "text": "Switching suppliers or services is always very difficult online.",
    "correct": "F"
  },
  {
    "id": "W2-WTB-TF-7",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 7,
    "text": "Electronic operation creates opportunities such as direct selling.",
    "correct": "T"
  },
  {
    "id": "W2-WTB-TF-8",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 8,
    "text": "Platforms can become threats even when they maintain a firm's sales volume.",
    "correct": "T"
  },
  {
    "id": "W2-WTB-TF-9",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 9,
    "text": "A platform may control customer relationships and data.",
    "correct": "T"
  },
  {
    "id": "W2-WTB-TF-10",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 10,
    "text": "Features can be copied quickly, so feature advantage may be temporary.",
    "correct": "T"
  },
  {
    "id": "W2-WTB-TF-11",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 11,
    "text": "Mass customization can allow variety without the old cost trade-off.",
    "correct": "T"
  },
  {
    "id": "W2-WTB-TF-12",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 12,
    "text": "Established firms have no legacy constraints.",
    "correct": "F"
  },
  {
    "id": "W2-WTB-TF-13",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 13,
    "text": "Technology alone guarantees competitive advantage.",
    "correct": "F"
  },
  {
    "id": "W2-WTB-TF-14",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 14,
    "text": "An organization should examine where customers begin their search.",
    "correct": "T"
  },
  {
    "id": "W2-WTB-TF-15",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "TF",
    "num": 15,
    "text": "Competitive advantage can become compressed in the new environment.",
    "correct": "T"
  },
  {
    "id": "W2-WTB-MCQ-1",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 1,
    "text": "One major change in the new environment is:",
    "options": {
      "A": "Higher barriers everywhere",
      "B": "Lower barriers in many sectors",
      "C": "No competition",
      "D": "Less information"
    },
    "correct": "B"
  },
  {
    "id": "W2-WTB-MCQ-2",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 2,
    "text": "Information asymmetry means:",
    "options": {
      "A": "Buyer and seller have exactly the same information",
      "B": "One side knows more than the other",
      "C": "Prices never change",
      "D": "Products cannot be compared"
    },
    "correct": "B"
  },
  {
    "id": "W2-WTB-MCQ-3",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 3,
    "text": "Online buyers may know:",
    "options": {
      "A": "Less about alternatives",
      "B": "As much or more about alternatives",
      "C": "Nothing about price",
      "D": "Only the seller's opinion"
    },
    "correct": "B"
  },
  {
    "id": "W2-WTB-MCQ-4",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 4,
    "text": "Speed of imitation can change from years to:",
    "options": {
      "A": "Decades",
      "B": "Months or less",
      "C": "Centuries",
      "D": "Never"
    },
    "correct": "B"
  },
  {
    "id": "W2-WTB-MCQ-5",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 5,
    "text": "Which is an opportunity?",
    "options": {
      "A": "Direct selling",
      "B": "Less reach",
      "C": "Less information",
      "D": "More paperwork"
    },
    "correct": "A"
  },
  {
    "id": "W2-WTB-MCQ-6",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 6,
    "text": "A platform may threaten a firm because the firm may lose:",
    "options": {
      "A": "Customer relationship and data",
      "B": "Its office furniture",
      "C": "Its legal name",
      "D": "Its employees automatically"
    },
    "correct": "A"
  },
  {
    "id": "W2-WTB-MCQ-7",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 7,
    "text": "Why can competing only on features be difficult?",
    "options": {
      "A": "Features cannot be copied",
      "B": "Features may be imitated quickly",
      "C": "Customers never notice features",
      "D": "Features reduce all costs"
    },
    "correct": "B"
  },
  {
    "id": "W2-WTB-MCQ-8",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 8,
    "text": "Mass customization mainly combines:",
    "options": {
      "A": "Variety with controlled cost",
      "B": "No variety with high cost",
      "C": "Manual work with no data",
      "D": "Only local sales"
    },
    "correct": "A"
  },
  {
    "id": "W2-WTB-MCQ-9",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 9,
    "text": "Established organizations may struggle because of:",
    "options": {
      "A": "Legacy systems and existing commitments",
      "B": "Having no customers",
      "C": "Having no products",
      "D": "Being too small by definition"
    },
    "correct": "A"
  },
  {
    "id": "W2-WTB-MCQ-10",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 10,
    "text": "A useful competitive question is:",
    "options": {
      "A": "Where does the customer's decision begin?",
      "B": "What color is the office?",
      "C": "How many chairs are there?",
      "D": "How old is the logo?"
    },
    "correct": "A"
  },
  {
    "id": "W2-WTB-MCQ-11",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 11,
    "text": "Electronic business can reduce the protection provided by:",
    "options": {
      "A": "Distance",
      "B": "Customer information",
      "C": "Data",
      "D": "Search"
    },
    "correct": "A"
  },
  {
    "id": "W2-WTB-MCQ-12",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 12,
    "text": "Scale still matters when it provides:",
    "options": {
      "A": "Real economic advantages",
      "B": "No benefits at all",
      "C": "Only decoration",
      "D": "Less access"
    },
    "correct": "A"
  },
  {
    "id": "W2-WTB-MCQ-13",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 13,
    "text": "A firm supplying a platform may lose:",
    "options": {
      "A": "Pricing power",
      "B": "All production capability automatically",
      "C": "Its legal status",
      "D": "All employees"
    },
    "correct": "A"
  },
  {
    "id": "W2-WTB-MCQ-14",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 14,
    "text": "A new entrant can sometimes compete without:",
    "options": {
      "A": "The same physical scale as an established firm",
      "B": "Any customers",
      "C": "Any value",
      "D": "Any process"
    },
    "correct": "A"
  },
  {
    "id": "W2-WTB-MCQ-15",
    "week": 2,
    "sourceType": "WTB",
    "sourceLabel": "Week 2 Test Bank",
    "part": "MCQ",
    "num": 15,
    "text": "Competitive advantage may become:",
    "options": {
      "A": "Longer automatically",
      "B": "Compressed and harder to sustain",
      "C": "Irrelevant to strategy",
      "D": "Impossible to measure"
    },
    "correct": "B"
  },
  {
    "id": "W3-TB-MCQ-1",
    "week": 3,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 3",
    "part": "MCQ",
    "num": 1,
    "text": "What is the primary structural effect of removing steps rather than merely accelerating them in electronic operations?",
    "options": {
      "A": "Accelerating existing steps completely eliminates the need for functional boundaries.",
      "B": "Step removal completely removes the need for human exception handling.",
      "C": "Disintermediation of steps fundamentally alters the firm's overall cost structure.",
      "D": "Step removal guarantees an increase in process handoffs across departments."
    },
    "correct": "C"
  },
  {
    "id": "W3-TB-MCQ-2",
    "week": 3,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 3",
    "part": "MCQ",
    "num": 2,
    "text": "What key question distinguishes process redesign from process automation?",
    "options": {
      "A": "Redesign asks why a step is performed, whereas automation asks how it can be done faster.",
      "B": "Redesign asks who will execute software, whereas automation asks where data is collected.",
      "C": "Redesign asks how to accelerate existing steps, whereas automation asks why errors occur.",
      "D": "Redesign asks how to reduce software costs, whereas automation asks how to replace employees."
    },
    "correct": "A"
  },
  {
    "id": "W3-TB-MCQ-3",
    "week": 3,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 3",
    "part": "MCQ",
    "num": 3,
    "text": "Why does moving decisions to where information is available represent an organizational choice rather than an automatic technical result?",
    "options": {
      "A": "Shared systems automatically transfer legal authority to lower-level staff without executive approval.",
      "B": "Technical systems enforce strict top-down centralized decision-making regardless of firm preference.",
      "C": "Information availability enables broader decision-making, but management must intentionally decide to delegate authority.",
      "D": "Decision rights automatically transfer to external vendors whenever new databases are implemented."
    },
    "correct": "C"
  },
  {
    "id": "W3-TB-MCQ-4",
    "week": 3,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 3",
    "part": "MCQ",
    "num": 4,
    "text": "What major risk accompanies outsourcing core or central organizational activities?",
    "options": {
      "A": "The essential capability, skilled staff, and accumulated knowledge depart with the activity and are difficult to recover.",
      "B": "External partners gain mandatory ownership of all internal organizational databases.",
      "C": "The firm permanently loses the technical ability to automate its remaining transaction tasks.",
      "D": "Outsourcing immediately causes internal coordination costs to double across all departments."
    },
    "correct": "A"
  },
  {
    "id": "W3-TB-MCQ-5",
    "week": 3,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 3",
    "part": "MCQ",
    "num": 5,
    "text": "What happens when an organization automates routine execution without developing its workforce?",
    "options": {
      "A": "The organization completely removes the need for continuous skill acquisition across all functions.",
      "B": "Employee error rates drop to zero because automated systems resolve all exception processing.",
      "C": "Departmental measurements automatically align across all organizational boundaries.",
      "D": "The remaining non-routine work becomes significantly harder for employees who lack training in critical judgment."
    },
    "correct": "D"
  },
  {
    "id": "W3-TB-TF-1",
    "week": 3,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 3",
    "part": "TF",
    "num": 1,
    "text": "Self-service is purely a cost transfer to the customer without providing any benefits to process accuracy or user control.",
    "correct": "F"
  },
  {
    "id": "W3-TB-TF-2",
    "week": 3,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 3",
    "part": "TF",
    "num": 2,
    "text": "Automating an unnecessary process step entrenches it into the system, making it expensive and difficult to remove later.",
    "correct": "T"
  },
  {
    "id": "W3-TB-TF-3",
    "week": 3,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 3",
    "part": "TF",
    "num": 3,
    "text": "When cross-functional systems are installed while retaining traditional departmental measurements, managers work in synergy without conflict.",
    "correct": "F"
  },
  {
    "id": "W3-TB-TF-4",
    "week": 3,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 3",
    "part": "TF",
    "num": 4,
    "text": "As external coordination costs decrease due to technology, the firm's boundaries tend to move outward as it relies more on external partners.",
    "correct": "T"
  },
  {
    "id": "W3-TB-TF-5",
    "week": 3,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 3",
    "part": "TF",
    "num": 5,
    "text": "Management must demonstrate visible and genuine tolerance for failed experiments to encourage innovative proposals within the organization.",
    "correct": "T"
  },
  {
    "id": "W3-WTB-TF-1",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 1,
    "text": "Electronic operation can arrange process steps in parallel",
    "correct": "T"
  },
  {
    "id": "W3-WTB-TF-2",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 2,
    "text": "Self-service can improve accuracy in some processes.",
    "correct": "T"
  },
  {
    "id": "W3-WTB-TF-3",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 3,
    "text": "Automation and process redesign mean exactly the same thing.",
    "correct": "F"
  },
  {
    "id": "W3-WTB-TF-4",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 4,
    "text": "Redesign asks why a process is performed.",
    "correct": "T"
  },
  {
    "id": "W3-WTB-TF-5",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 5,
    "text": "Automating an unnecessary step can entrench it.",
    "correct": "T"
  },
  {
    "id": "W3-WTB-TF-6",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 6,
    "text": "Systems crossing departments can make functional boundaries less significant.",
    "correct": "T"
  },
  {
    "id": "W3-WTB-TF-7",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 7,
    "text": "More available information can allow decisions to move closer to where it is used.",
    "correct": "T"
  },
  {
    "id": "W3-WTB-TF-8",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 8,
    "text": "Outsourcing a central capability is always easy to reverse.",
    "correct": "F"
  },
  {
    "id": "W3-WTB-TF-9",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 9,
    "text": "Routine work may be replaced by exception handling and judgment.",
    "correct": "T"
  },
  {
    "id": "W3-WTB-TF-10",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 10,
    "text": "Continuous skill development becomes important as work changes.",
    "correct": "T"
  },
  {
    "id": "W3-WTB-TF-11",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 11,
    "text": "Cross-functional systems work best when departments keep conflicting measures.",
    "correct": "F"
  },
  {
    "id": "W3-WTB-TF-12",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 12,
    "text": "Lower coordination costs can move the boundary of the firm outward.",
    "correct": "T"
  },
  {
    "id": "W3-WTB-TF-13",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 13,
    "text": "Virtual organizations may operate through many partners.",
    "correct": "T"
  },
  {
    "id": "W3-WTB-TF-14",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 14,
    "text": "Punishing failed experiments encourages more experimentation.",
    "correct": "F"
  },
  {
    "id": "W3-WTB-TF-15",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "TF",
    "num": 15,
    "text": "Management must understand what technology can and cannot do.",
    "correct": "T"
  },
  {
    "id": "W3-WTB-MCQ-1",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 1,
    "text": "Which process change can reduce elapsed time?",
    "options": {
      "A": "Simultaneity",
      "B": "More handoffs",
      "C": "More approvals",
      "D": "More paper"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-2",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 2,
    "text": "Self-service means:",
    "options": {
      "A": "The customer performs steps previously done by the firm",
      "B": "The supplier does everything",
      "C": "No one enters data",
      "D": "Only managers use systems"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-3",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 3,
    "text": "Automation asks mainly:",
    "options": {
      "A": "Why does the process exist?",
      "B": "How can this step be done faster?",
      "C": "Who owns the building?",
      "D": "How can the product be colored?"
    },
    "correct": "B"
  },
  {
    "id": "W3-WTB-MCQ-4",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 4,
    "text": "Process redesign asks:",
    "options": {
      "A": "Why is this step performed?",
      "B": "How many employees are present?",
      "C": "What is the office size?",
      "D": "What is the logo?"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-5",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 5,
    "text": "Automating an unnecessary step can:",
    "options": {
      "A": "Entrench it in the system",
      "B": "Remove it automatically",
      "C": "Make it free",
      "D": "Make it optional"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-6",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 6,
    "text": "When information is available widely, decisions:",
    "options": {
      "A": "May be taken where best taken",
      "B": "Must always be centralized",
      "C": "Must always be automated",
      "D": "Cannot be made"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-7",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 7,
    "text": "A system crossing sales, warehouse and accounting is:",
    "options": {
      "A": "Cross-functional",
      "B": "Single-purpose only",
      "C": "Manual only",
      "D": "Unrelated to process"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-8",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 8,
    "text": "Lower coordination costs can encourage:",
    "options": {
      "A": "Outsourcing and networks",
      "B": "More isolation",
      "C": "More paper",
      "D": "Less collaboration"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-9",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 9,
    "text": "After routine work is automated, employees may handle more:",
    "options": {
      "A": "Exceptions and judgment",
      "B": "Typing only",
      "C": "Paper filing",
      "D": "No work"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-10",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 10,
    "text": "Training becomes a standing requirement because:",
    "options": {
      "A": "Skills need continuous renewal",
      "B": "Systems never change",
      "C": "People stop learning",
      "D": "Technology disappears"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-11",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 11,
    "text": "Outsourcing a central capability may cause loss of:",
    "options": {
      "A": "Capability and accumulated knowledge",
      "B": "All customers immediately",
      "C": "All products",
      "D": "All legal rights"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-12",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 12,
    "text": "Cross-functional measurement should:",
    "options": {
      "A": "Span departments",
      "B": "Measure only one department",
      "C": "Ignore the process",
      "D": "Reward conflicting goals"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-13",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 13,
    "text": "A virtual organization operates largely through:",
    "options": {
      "A": "Partners",
      "B": "Only one office",
      "C": "Only manual work",
      "D": "Government departments"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-14",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 14,
    "text": "An organisation that punishes failed experiments may receive:",
    "options": {
      "A": "Only safer proposals",
      "B": "More innovation automatically",
      "C": "More experiments",
      "D": "No management"
    },
    "correct": "A"
  },
  {
    "id": "W3-WTB-MCQ-15",
    "week": 3,
    "sourceType": "WTB",
    "sourceLabel": "Week 3 Test Bank",
    "part": "MCQ",
    "num": 15,
    "text": "A key management capability is:",
    "options": {
      "A": "Redesigning processes",
      "B": "Avoiding all change",
      "C": "Ignoring partners",
      "D": "Measuring only revenue"
    },
    "correct": "A"
  },
  {
    "id": "W4-TB-MCQ-1",
    "week": 4,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 4",
    "part": "MCQ",
    "num": 1,
    "text": "Why is electronic tendering in Business-to-Government (B2G) transactions effective in constraining discretion?",
    "options": {
      "A": "It allows government agencies to bypass formal evaluation rules entirely.",
      "B": "It eliminates the need for technical staff during bid evaluations.",
      "C": "It forces all vendors to compete using reverse auction bidding.",
      "D": "Transparency is an automatic byproduct that records invitations, submissions, and award decisions."
    },
    "correct": "D"
  },
  {
    "id": "W4-TB-MCQ-2",
    "week": 4,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 4",
    "part": "MCQ",
    "num": 2,
    "text": "What is a platform's principal product in Consumer-to-Consumer (C2C) transactions?",
    "options": {
      "A": "The trust that makes transactions between strangers possible.",
      "B": "The physical products sold directly by the platform provider.",
      "C": "The complete elimination of platform transaction fees.",
      "D": "The procurement algorithms used for government tendering."
    },
    "correct": "A"
  },
  {
    "id": "W4-TB-MCQ-3",
    "week": 4,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 4",
    "part": "MCQ",
    "num": 3,
    "text": "What is the source of the greatest value in Business-to-Business (B2B) transactions?",
    "options": {
      "A": "One-off price concessions negotiated during annual contracts.",
      "B": "Eliminating all switching costs when changing trading partners.",
      "C": "The implementation of reverse auction mechanisms.",
      "D": "Systems integration that links a buyer's and supplier's ordering systems."
    },
    "correct": "D"
  },
  {
    "id": "W4-TB-MCQ-4",
    "week": 4,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 4",
    "part": "MCQ",
    "num": 4,
    "text": "How does Business-to-Business (B2B) commerce compare to consumer commerce in terms of transaction value and visibility?",
    "options": {
      "A": "It exceeds consumer commerce in value but attracts far less attention.",
      "B": "It is smaller in value but receives significantly more public attention.",
      "C": "It is larger in value and relies heavily on public advertising campaigns.",
      "D": "It is equal in value and shares identical marketing strategies."
    },
    "correct": "A"
  },
  {
    "id": "W4-TB-MCQ-5",
    "week": 4,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 4",
    "part": "MCQ",
    "num": 5,
    "text": "Which operational factor in Business-to-Consumer (B2C) e-business determines profitability more often than price does?",
    "options": {
      "A": "Fulfilment economics, such as delivery to many addresses and handling returns.",
      "B": "Payment gateway transaction fees for credit card processing.",
      "C": "The implementation of reverse auction mechanisms.",
      "D": "The initial cost of website development and hosting."
    },
    "correct": "A"
  },
  {
    "id": "W4-TB-TF-1",
    "week": 4,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 4",
    "part": "TF",
    "num": 1,
    "text": "Electronic inter-agency exchange removes bureaucracy by preventing citizens from having to carry documents between government offices.",
    "correct": "T"
  },
  {
    "id": "W4-TB-TF-2",
    "week": 4,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 4",
    "part": "TF",
    "num": 2,
    "text": "An e-business should choose its form based primarily on the available technology rather than following the customer.",
    "correct": "F"
  },
  {
    "id": "W4-TB-TF-3",
    "week": 4,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 4",
    "part": "TF",
    "num": 3,
    "text": "Reverse auction mechanisms work best when quality is hard to specify and price is not the main variable.",
    "correct": "F"
  },
  {
    "id": "W4-TB-TF-4",
    "week": 4,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 4",
    "part": "TF",
    "num": 4,
    "text": "A manufacturer selling directly to end consumers at distributor prices can cause channel conflict with its existing distributors.",
    "correct": "T"
  },
  {
    "id": "W4-TB-TF-5",
    "week": 4,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 4",
    "part": "TF",
    "num": 5,
    "text": "An organization making a Business-to-Business purchase decides through a single individual acting alone.",
    "correct": "F"
  },
  {
    "id": "W4-WTB-TF-1",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 1,
    "text": "Business-to-consumer transactions involve a firm and an individual.",
    "correct": "T"
  },
  {
    "id": "W4-WTB-TF-2",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 2,
    "text": "Business-to-business transactions are usually small and occasional.",
    "correct": "F"
  },
  {
    "id": "W4-WTB-TF-3",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 3,
    "text": "Consumer-to-consumer transactions may use a platform.",
    "correct": "T"
  },
  {
    "id": "W4-WTB-TF-4",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 4,
    "text": "Consumer-to-business can involve individuals offering terms to firms.",
    "correct": "T"
  },
  {
    "id": "W4-WTB-TF-5",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 5,
    "text": "Government-to-citizen services can include electronic applications and payments.",
    "correct": "T"
  },
  {
    "id": "W4-WTB-TF-6",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 6,
    "text": "Business-to-government can include electronic tendering.",
    "correct": "T"
  },
  {
    "id": "W4-WTB-TF-7",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 7,
    "text": "B2C fulfillment can be costly because goods go to many addresses.",
    "correct": "T"
  },
  {
    "id": "W4-WTB-TF-8",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 8,
    "text": "B2B decisions may involve several people.",
    "correct": "T"
  },
  {
    "id": "W4-WTB-TF-9",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 9,
    "text": "B2B prices are always posted and never negotiated.",
    "correct": "F"
  },
  {
    "id": "W4-WTB-TF-10",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 10,
    "text": "A platform can provide trust between strangers.",
    "correct": "T"
  },
  {
    "id": "W4-WTB-TF-11",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 11,
    "text": "Reverse auctions work best when quality is difficult to specify.",
    "correct": "F"
  },
  {
    "id": "W4-WTB-TF-12",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 12,
    "text": "Electronic tendering can increase transparency.",
    "correct": "T"
  },
  {
    "id": "W4-WTB-TF-13",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 13,
    "text": "Direct selling can create channel conflict with distributors.",
    "correct": "T"
  },
  {
    "id": "W4-WTB-TF-14",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 14,
    "text": "Using a platform has no effect on customer relationship or margin.",
    "correct": "F"
  },
  {
    "id": "W4-WTB-TF-15",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "TF",
    "num": 15,
    "text": "The form of electronic business should follow the customer and relationship.",
    "correct": "T"
  },
  {
    "id": "W4-WTB-MCQ-1",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 1,
    "text": "B2C means:",
    "options": {
      "A": "Business to Consumer",
      "B": "Business to Company",
      "C": "Buyer to Customer",
      "D": "Business to Government"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-2",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 2,
    "text": "B2B means:",
    "options": {
      "A": "Business to Business",
      "B": "Buyer to Buyer",
      "C": "Business to Bank",
      "D": "Business to Citizen"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-3",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 3,
    "text": "B2B transactions are often:",
    "options": {
      "A": "Larger and repeated",
      "B": "Tiny and random",
      "C": "Only cash",
      "D": "Only one-time"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-4",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 4,
    "text": "A B2C business commonly needs:",
    "options": {
      "A": "Scalable service and fulfillment",
      "B": "No logistics",
      "C": "No trust",
      "D": "No returns"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-5",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 5,
    "text": "Why can B2C fulfillment be expensive?",
    "options": {
      "A": "Many deliveries to many addresses",
      "B": "No customers",
      "C": "No products",
      "D": "Only one delivery"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-6",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 6,
    "text": "A B2B decision may include:",
    "options": {
      "A": "Purchasing, technical, finance and users",
      "B": "Only a child",
      "C": "Only one cashier",
      "D": "Only a delivery driver"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-7",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 7,
    "text": "A platform's key role in C2C is often to provide:",
    "options": {
      "A": "Trust and dispute resolution",
      "B": "Manufacturing",
      "C": "Warehousing only",
      "D": "Tax collection"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-8",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 8,
    "text": "A reverse auction is one where:",
    "options": {
      "A": "Sellers bid downward",
      "B": "Buyers always bid upward",
      "C": "No one bids",
      "D": "The government sets every price"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-9",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 9,
    "text": "Reverse auctions work poorly when:",
    "options": {
      "A": "Quality is hard to specify",
      "B": "Requirements are standardized",
      "C": "Price is the main variable",
      "D": "Specifications are clear"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-10",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 10,
    "text": "Electronic tendering can improve:",
    "options": {
      "A": "Transparency",
      "B": "Paper use",
      "C": "Hidden decisions",
      "D": "Manual duplication"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-11",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 11,
    "text": "Government-to-citizen services may provide:",
    "options": {
      "A": "Services and applications online",
      "B": "Only private advertising",
      "C": "Only factory production",
      "D": "Only imports"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-12",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 12,
    "text": "Direct selling by a manufacturer may cause:",
    "options": {
      "A": "Channel conflict",
      "B": "No reaction",
      "C": "Automatic distributor support",
      "D": "Lower competition only"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-13",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 13,
    "text": "Using a platform may trade reach for:",
    "options": {
      "A": "Relationship and margin",
      "B": "More warehouses",
      "C": "Less trust",
      "D": "More paperwork"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-14",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 14,
    "text": "Systems integration between firms can:",
    "options": {
      "A": "Automate orders and replenishment",
      "B": "Remove all products",
      "C": "Stop communication",
      "D": "Prevent invoicing"
    },
    "correct": "A"
  },
  {
    "id": "W4-WTB-MCQ-15",
    "week": 4,
    "sourceType": "WTB",
    "sourceLabel": "Week 4 Test Bank",
    "part": "MCQ",
    "num": 15,
    "text": "Choosing an electronic business form should mainly consider:",
    "options": {
      "A": "Customer and relationship economics",
      "B": "Website colors",
      "C": "Office size",
      "D": "Employee age"
    },
    "correct": "A"
  },
  {
    "id": "W5-TB-MCQ-1",
    "week": 5,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 5",
    "part": "MCQ",
    "num": 1,
    "text": "Which layer of infrastructure specifically addresses whether data flows across applications without manual re-entry?",
    "options": {
      "A": "Network layer",
      "B": "Integration layer",
      "C": "Platform layer",
      "D": "Presentation layer"
    },
    "correct": "B"
  },
  {
    "id": "W5-TB-MCQ-2",
    "week": 5,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 5",
    "part": "MCQ",
    "num": 2,
    "text": "Why is specifying bandwidth alone insufficient when purchasing network connectivity for interactive systems?",
    "options": {
      "A": "Bandwidth determines the cost of dedicated private networks but not public connections.",
      "B": "Interactive applications require bulk data transfers that bypass bandwidth limits.",
      "C": "High bandwidth does not prevent high latency, which severely impacts interactive application responsiveness.",
      "D": "Bandwidth measures security protocols rather than physical connection capacity."
    },
    "correct": "C"
  },
  {
    "id": "W5-TB-MCQ-3",
    "week": 5,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 5",
    "part": "MCQ",
    "num": 3,
    "text": "What is the primary business risk associated with adopting a Software as a Service (SaaS) hosting model?",
    "options": {
      "A": "It requires significant upfront capital expenditure for hardware installation.",
      "B": "The organization must manage elasticity and server capacity manually.",
      "C": "It forces the organization to write custom middleware for daily operations.",
      "D": "The organization surrenders control over application changes, functionality, and pricing updates to the provider."
    },
    "correct": "D"
  },
  {
    "id": "W5-TB-MCQ-4",
    "week": 5,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 5",
    "part": "MCQ",
    "num": 4,
    "text": "What common outcome occurs when an organization maintains duplicate data storage across multiple isolated systems?",
    "options": {
      "A": "System migration costs are eliminated entirely during software upgrades.",
      "B": "Data consistency automatically improves through redundant backups.",
      "C": "Data quality improves downstream through automated error correction.",
      "D": "Data diverges over time, leading to conflicting records for the same fact across systems."
    },
    "correct": "D"
  },
  {
    "id": "W5-TB-MCQ-5",
    "week": 5,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 5",
    "part": "MCQ",
    "num": 5,
    "text": "What underlying business issue is frequently concealed when a technical proposal defers reporting and analytics to a second phase?",
    "options": {
      "A": "The system will require dedicated private network connections before deployment.",
      "B": "The organization may be unable to obtain the information needed to justify the initial investment return.",
      "C": "The software vendor lacks the technical capability to build databases.",
      "D": "Staff will automatically refuse to adopt the user interface in the first phase."
    },
    "correct": "B"
  },
  {
    "id": "W5-TB-TF-1",
    "week": 5,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 5",
    "part": "TF",
    "num": 1,
    "text": "Virtual Private Networks (VPNs) provide dedicated physical connections between parties at a higher cost than private networks.",
    "correct": "F"
  },
  {
    "id": "W5-TB-TF-2",
    "week": 5,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 5",
    "part": "TF",
    "num": 2,
    "text": "Data quality must be managed at entry because correcting data errors downstream is expensive and incomplete.",
    "correct": "T"
  },
  {
    "id": "W5-TB-TF-3",
    "week": 5,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 5",
    "part": "TF",
    "num": 3,
    "text": "Integration middleware produces visible user interfaces that allow staff to track real-time data entry across platforms.",
    "correct": "F"
  },
  {
    "id": "W5-TB-TF-4",
    "week": 5,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 5",
    "part": "TF",
    "num": 4,
    "text": "Elasticity in Infrastructure as a Service (IaaS) allows organizations to convert fixed capital commitments into variable costs by scaling capacity with demand.",
    "correct": "T"
  },
  {
    "id": "W5-TB-TF-5",
    "week": 5,
    "sourceType": "TB",
    "sourceLabel": "Test Bank 5",
    "part": "TF",
    "num": 5,
    "text": "Extensive custom configuration of an enterprise package to match existing company processes reduces the financial cost of future software upgrades.",
    "correct": "F"
  },
  {
    "id": "W5-WTB-TF-1",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 1,
    "text": "Infrastructure can be understood as layers.",
    "correct": "T"
  },
  {
    "id": "W5-WTB-TF-2",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 2,
    "text": "Integration connects applications and can reduce re-entry of data.",
    "correct": "T"
  },
  {
    "id": "W5-WTB-TF-3",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 3,
    "text": "Presentation concerns usability and adoption.",
    "correct": "T"
  },
  {
    "id": "W5-WTB-TF-4",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 4,
    "text": "Protocols are agreed rules for communication.",
    "correct": "T"
  },
  {
    "id": "W5-WTB-TF-5",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 5,
    "text": "Bandwidth and latency mean exactly the same thing.",
    "correct": "F"
  },
  {
    "id": "W5-WTB-TF-6",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 6,
    "text": "Availability is the proportion of time a service is in operation.",
    "correct": "T"
  },
  {
    "id": "W5-WTB-TF-7",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 7,
    "text": "Common protocols can reduce the cost of connecting partners.",
    "correct": "T"
  },
  {
    "id": "W5-WTB-TF-8",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 8,
    "text": "Databases are used to manage organizational data.",
    "correct": "T"
  },
  {
    "id": "W5-WTB-TF-9",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 9,
    "text": "Data quality is important for decision making.",
    "correct": "T"
  },
  {
    "id": "W5-WTB-TF-10",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 10,
    "text": "Hosted services can change the organization's commitments.",
    "correct": "T"
  },
  {
    "id": "W5-WTB-TF-11",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 11,
    "text": "SaaS means the customer manages every physical server itself.",
    "correct": "F"
  },
  {
    "id": "W5-WTB-TF-12",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 12,
    "text": "Hybrid hosting can combine different hosting approaches.",
    "correct": "T"
  },
  {
    "id": "W5-WTB-TF-13",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 13,
    "text": "A technical proposal can hide business decisions.",
    "correct": "T"
  },
  {
    "id": "W5-WTB-TF-14",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 14,
    "text": "An application that users avoid can still deliver its full expected value.",
    "correct": "F"
  },
  {
    "id": "W5-WTB-TF-15",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "TF",
    "num": 15,
    "text": "Managers need not build systems but need enough understanding to question proposals.",
    "correct": "T"
  },
  {
    "id": "W5-WTB-MCQ-1",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 1,
    "text": "Which layer provides connectivity?",
    "options": {
      "A": "Network",
      "B": "Presentation",
      "C": "Application",
      "D": "Database"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-2",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 2,
    "text": "Which layer contains systems performing business functions?",
    "options": {
      "A": "Applications",
      "B": "Network",
      "C": "Presentation",
      "D": "Keyboard"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-3",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 3,
    "text": "Integration mainly helps data:",
    "options": {
      "A": "Flow between applications without re-entry",
      "B": "Disappear",
      "C": "Become paper",
      "D": "Lose accuracy"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-4",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 4,
    "text": "Presentation mainly concerns:",
    "options": {
      "A": "Usability and adoption",
      "B": "Server electricity",
      "C": "Supplier contracts",
      "D": "Warehouse size"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-5",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 5,
    "text": "A protocol is:",
    "options": {
      "A": "An agreed rule for communication",
      "B": "A type of employee",
      "C": "A warehouse",
      "D": "A product"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-6",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 6,
    "text": "Bandwidth refers to:",
    "options": {
      "A": "Connection capacity",
      "B": "Delay only",
      "C": "User identity",
      "D": "Database size only"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-7",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 7,
    "text": "Latency refers to:",
    "options": {
      "A": "Transmission delay",
      "B": "Storage capacity",
      "C": "Price",
      "D": "Security policy"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-8",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 8,
    "text": "Availability measures:",
    "options": {
      "A": "How much time a service is usable",
      "B": "Number of employees",
      "C": "Number of products",
      "D": "Customer age"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-9",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 9,
    "text": "Common protocols make it easier to:",
    "options": {
      "A": "Connect parties without bilateral arrangements",
      "B": "Avoid all data",
      "C": "Remove networks",
      "D": "Stop suppliers"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-10",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 10,
    "text": "Good data should be:",
    "options": {
      "A": "Accurate and useful for decisions",
      "B": "Random",
      "C": "Duplicated without control",
      "D": "Always deleted"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-11",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 11,
    "text": "SaaS generally provides software as:",
    "options": {
      "A": "A service",
      "B": "A physical warehouse",
      "C": "A paper form",
      "D": "A manual process"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-12",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 12,
    "text": "A hybrid hosting model:",
    "options": {
      "A": "Combines different hosting approaches",
      "B": "Uses no technology",
      "C": "Uses only paper",
      "D": "Has no provider"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-13",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 13,
    "text": "Why is integration often a business concern?",
    "options": {
      "A": "It determines whether systems work together",
      "B": "It changes office colors",
      "C": "It removes all customers",
      "D": "It replaces management"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-14",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 14,
    "text": "If users avoid an application, its usability is:",
    "options": {
      "A": "A problem",
      "B": "Irrelevant",
      "C": "Guaranteed",
      "D": "Perfect"
    },
    "correct": "A"
  },
  {
    "id": "W5-WTB-MCQ-15",
    "week": 5,
    "sourceType": "WTB",
    "sourceLabel": "Week 5 Test Bank",
    "part": "MCQ",
    "num": 15,
    "text": "A manager reviewing a technical proposal should ask about:",
    "options": {
      "A": "Cost, capacity, dependence and business fit",
      "B": "Only brand color",
      "C": "Only screen size",
      "D": "Only employee names"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-TF-1",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 1,
    "text": "Confidentiality asks whether others can read the data.",
    "correct": "T"
  },
  {
    "id": "W6-WTB-TF-2",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 2,
    "text": "Integrity concerns whether data has been altered.",
    "correct": "T"
  },
  {
    "id": "W6-WTB-TF-3",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 3,
    "text": "Authentication checks who a party is.",
    "correct": "T"
  },
  {
    "id": "W6-WTB-TF-4",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 4,
    "text": "Authorization checks whether a party is permitted to act.",
    "correct": "T"
  },
  {
    "id": "W6-WTB-TF-5",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 5,
    "text": "Availability is not a security requirement.",
    "correct": "F"
  },
  {
    "id": "W6-WTB-TF-6",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 6,
    "text": "Non-repudiation helps prevent a party denying an action.",
    "correct": "T"
  },
  {
    "id": "W6-WTB-TF-7",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 7,
    "text": "Interception mainly threatens confidentiality.",
    "correct": "T"
  },
  {
    "id": "W6-WTB-TF-8",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 8,
    "text": "Impersonation threatens authentication.",
    "correct": "T"
  },
  {
    "id": "W6-WTB-TF-9",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 9,
    "text": "Denial of service mainly threatens availability.",
    "correct": "T"
  },
  {
    "id": "W6-WTB-TF-10",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 10,
    "text": "Symmetric encryption uses one key for encryption and decryption.",
    "correct": "T"
  },
  {
    "id": "W6-WTB-TF-11",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 11,
    "text": "A public key alone proves the holder's identity.",
    "correct": "F"
  },
  {
    "id": "W6-WTB-TF-12",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 12,
    "text": "A digital certificate links a public key to an identity through an authority.",
    "correct": "T"
  },
  {
    "id": "W6-WTB-TF-13",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 13,
    "text": "Cash on delivery can shift payment risk toward the seller.",
    "correct": "T"
  },
  {
    "id": "W6-WTB-TF-14",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 14,
    "text": "Escrow can support transactions between strangers.",
    "correct": "T"
  },
  {
    "id": "W6-WTB-TF-15",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "TF",
    "num": 15,
    "text": "Security depends only on technology, not organization.",
    "correct": "F"
  },
  {
    "id": "W6-WTB-MCQ-1",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 1,
    "text": "Confidentiality protects against:",
    "options": {
      "A": "Unauthorised reading",
      "B": "Price changes",
      "C": "Delivery delays",
      "D": "Poor design"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-2",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 2,
    "text": "Integrity asks:",
    "options": {
      "A": "Has the data been altered?",
      "B": "Who is the user?",
      "C": "Is the service available?",
      "D": "Who pays?"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-3",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 3,
    "text": "Authentication asks:",
    "options": {
      "A": "Is the other party who they claim to be?",
      "B": "Can data be read?",
      "C": "Is payment cheap?",
      "D": "Is stock available?"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-4",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 4,
    "text": "Authorization asks:",
    "options": {
      "A": "Is this party permitted to do this?",
      "B": "Is the message encrypted?",
      "C": "Is the server fast?",
      "D": "Is the price fair?"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-5",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 5,
    "text": "Non-repudiation helps show:",
    "options": {
      "A": "Who performed an action",
      "B": "How fast a network is",
      "C": "How much stock exists",
      "D": "Where a warehouse is"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-6",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 6,
    "text": "A denial-of-service attack mainly affects:",
    "options": {
      "A": "Availability",
      "B": "Confidentiality",
      "C": "Product quality",
      "D": "Pricing"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-7",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 7,
    "text": "Symmetric encryption uses:",
    "options": {
      "A": "One key",
      "B": "A public key only",
      "C": "No key",
      "D": "Three passwords"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-8",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 8,
    "text": "Asymmetric encryption uses:",
    "options": {
      "A": "Public and private keys",
      "B": "One shared key only",
      "C": "No keys",
      "D": "Only a password"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-9",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 9,
    "text": "A hash function is useful for:",
    "options": {
      "A": "Detecting alteration",
      "B": "Delivering goods",
      "C": "Setting prices",
      "D": "Choosing suppliers"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-10",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 10,
    "text": "A digital signature supports:",
    "options": {
      "A": "Authentication and non-repudiation",
      "B": "Warehouse storage",
      "C": "Customer delivery",
      "D": "Price comparison"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-11",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 11,
    "text": "A digital certificate helps:",
    "options": {
      "A": "Bind a key to an identity",
      "B": "Increase bandwidth",
      "C": "Reduce inventory",
      "D": "Set a product price"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-12",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 12,
    "text": "Which payment method involves payment on receipt?",
    "options": {
      "A": "Cash on delivery",
      "B": "Bank transfer",
      "C": "Escrow only",
      "D": "Subscription"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-13",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 13,
    "text": "Escrow means:",
    "options": {
      "A": "A third party holds funds pending performance",
      "B": "The seller keeps no records",
      "C": "The buyer pays twice",
      "D": "No payment occurs"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-14",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 14,
    "text": "Loss from unauthorized transactions should generally fall on:",
    "options": {
      "A": "The party best placed to prevent it",
      "B": "The customer always",
      "C": "The seller always",
      "D": "The state always"
    },
    "correct": "A"
  },
  {
    "id": "W6-WTB-MCQ-15",
    "week": 6,
    "sourceType": "WTB",
    "sourceLabel": "Week 6 Test Bank",
    "part": "MCQ",
    "num": 15,
    "text": "Which is an organizational security control?",
    "options": {
      "A": "Segregation of duties",
      "B": "Changing a logo",
      "C": "Adding a banner",
      "D": "Increasing product range"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-TF-1",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 1,
    "text": "A business model explains how value is created, delivered and captured.",
    "correct": "T"
  },
  {
    "id": "W7-WTB-TF-2",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 2,
    "text": "Value creation and value capture are exactly the same.",
    "correct": "F"
  },
  {
    "id": "W7-WTB-TF-3",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 3,
    "text": "A marketplace connects buyers and sellers.",
    "correct": "T"
  },
  {
    "id": "W7-WTB-TF-4",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 4,
    "text": "A subscription model uses recurring payments.",
    "correct": "T"
  },
  {
    "id": "W7-WTB-TF-5",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 5,
    "text": "Freemium provides a free basic service with paid enhancement.",
    "correct": "T"
  },
  {
    "id": "W7-WTB-TF-6",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 6,
    "text": "Network effects can increase value as users join.",
    "correct": "T"
  },
  {
    "id": "W7-WTB-TF-7",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 7,
    "text": "Multi-homing means users participate in several competing services.",
    "correct": "T"
  },
  {
    "id": "W7-WTB-TF-8",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 8,
    "text": "Advertising works equally well for every venture size.",
    "correct": "F"
  },
  {
    "id": "W7-WTB-TF-9",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 9,
    "text": "Customer acquisition cost should be compared with lifetime value.",
    "correct": "T"
  },
  {
    "id": "W7-WTB-TF-10",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 10,
    "text": "A venture can be profitable per customer and still run out of cash while growing.",
    "correct": "T"
  },
  {
    "id": "W7-WTB-TF-11",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 11,
    "text": "A transaction fee can align a platform with successful transactions.",
    "correct": "T"
  },
  {
    "id": "W7-WTB-TF-12",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 12,
    "text": "A listing fee gives the platform an interest in whether listings actually sell.",
    "correct": "F"
  },
  {
    "id": "W7-WTB-TF-13",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 13,
    "text": "Undifferentiated offerings may compete mainly on price.",
    "correct": "T"
  },
  {
    "id": "W7-WTB-TF-14",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 14,
    "text": "Solving a problem nobody has is a common failure cause.",
    "correct": "T"
  },
  {
    "id": "W7-WTB-TF-15",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "TF",
    "num": 15,
    "text": "Growth at a loss is always irrational.",
    "correct": "F"
  },
  {
    "id": "W7-WTB-MCQ-1",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 1,
    "text": "A business model must explain how value is:",
    "options": {
      "A": "Created, delivered and captured",
      "B": "Only advertised",
      "C": "Only delivered",
      "D": "Only measured"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-2",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 2,
    "text": "Which model connects buyers and sellers?",
    "options": {
      "A": "Marketplace",
      "B": "Subscription",
      "C": "Freemium",
      "D": "Direct employment"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-3",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 3,
    "text": "A subscription usually charges:",
    "options": {
      "A": "A recurring fee",
      "B": "Nothing",
      "C": "Only per employee",
      "D": "Only a listing fee"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-4",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 4,
    "text": "Freemium viability depends strongly on:",
    "options": {
      "A": "Conversion from free to paying",
      "B": "Office size",
      "C": "Number of colors",
      "D": "Warehouse location"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-5",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 5,
    "text": "A network effect means:",
    "options": {
      "A": "Value can rise as more users join",
      "B": "Costs always fall to zero",
      "C": "No users are needed",
      "D": "Prices never change"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-6",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 6,
    "text": "Multi-homing means:",
    "options": {
      "A": "Users use several competing services",
      "B": "Users use one service only",
      "C": "Firms merge",
      "D": "Customers stop buying"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-7",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 7,
    "text": "Customer acquisition cost is:",
    "options": {
      "A": "Cost of acquiring a customer",
      "B": "Profit from one customer",
      "C": "Price of a product",
      "D": "Warehouse cost only"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-8",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 8,
    "text": "Customer lifetime value measures:",
    "options": {
      "A": "Contribution over the customer relationship",
      "B": "Only the first sale",
      "C": "Only advertising cost",
      "D": "Only delivery cost"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-9",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 9,
    "text": "A model is generally viable when:",
    "options": {
      "A": "Lifetime value comfortably exceeds acquisition cost",
      "B": "Acquisition cost always exceeds value",
      "C": "No one pays",
      "D": "Costs are ignored"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-10",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 10,
    "text": "Why can growth exhaust cash?",
    "options": {
      "A": "Acquisition is paid now while value may arrive later",
      "B": "Customers never pay",
      "C": "Technology is free",
      "D": "There are no costs"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-11",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 11,
    "text": "A transaction fee charges:",
    "options": {
      "A": "A share of each transaction",
      "B": "A fee for every employee",
      "C": "Only a monthly salary",
      "D": "Nothing"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-12",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 12,
    "text": "Advertising usually needs:",
    "options": {
      "A": "A sufficiently large and identifiable audience",
      "B": "No audience",
      "C": "No traffic",
      "D": "Only warehouses"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-13",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 13,
    "text": "An undifferentiated offer in a transparent market may compete on:",
    "options": {
      "A": "Price",
      "B": "Office design",
      "C": "Employee uniforms",
      "D": "Packaging only"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-14",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 14,
    "text": "A common failure is:",
    "options": {
      "A": "Solving a problem nobody has",
      "B": "Testing demand first",
      "C": "Measuring retention",
      "D": "Controlling fulfillment"
    },
    "correct": "A"
  },
  {
    "id": "W7-WTB-MCQ-15",
    "week": 7,
    "sourceType": "WTB",
    "sourceLabel": "Week 7 Test Bank",
    "part": "MCQ",
    "num": 15,
    "text": "Before assuming network effects, a venture should examine:",
    "options": {
      "A": "Whether users multi-home",
      "B": "Only logo design",
      "C": "Office rent",
      "D": "Employee age"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-TF-1",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 1,
    "text": "Successful electronic organizations often focus strongly on customers.",
    "correct": "T"
  },
  {
    "id": "W8-WTB-TF-2",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 2,
    "text": "Data can be treated as an operating asset.",
    "correct": "T"
  },
  {
    "id": "W8-WTB-TF-3",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 3,
    "text": "Frequent iteration requires safe release and measurement.",
    "correct": "T"
  },
  {
    "id": "W8-WTB-TF-4",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 4,
    "text": "Successful organizations always avoid cannibalising existing products.",
    "correct": "F"
  },
  {
    "id": "W8-WTB-TF-5",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 5,
    "text": "Growth before unit economics can multiply losses.",
    "correct": "T"
  },
  {
    "id": "W8-WTB-TF-6",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 6,
    "text": "Traffic alone is the same as a business.",
    "correct": "F"
  },
  {
    "id": "W8-WTB-TF-7",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 7,
    "text": "Physical fulfillments can be underestimated by electronic ventures.",
    "correct": "T"
  },
  {
    "id": "W8-WTB-TF-8",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 8,
    "text": "Established firms may have legacy constraints.",
    "correct": "T"
  },
  {
    "id": "W8-WTB-TF-9",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 9,
    "text": "Established firms can respond to new entrants.",
    "correct": "T"
  },
  {
    "id": "W8-WTB-TF-10",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 10,
    "text": "A successful case can always be copied exactly elsewhere",
    "correct": "F"
  },
  {
    "id": "W8-WTB-TF-11",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 11,
    "text": "Data accumulated by a firm may become a competitive barrier.",
    "correct": "T"
  },
  {
    "id": "W8-WTB-TF-12",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 12,
    "text": "Data use can create obligations and trust risks",
    "correct": "T"
  },
  {
    "id": "W8-WTB-TF-13",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 13,
    "text": "Technology-first strategy guarantees customer demand.",
    "correct": "F"
  },
  {
    "id": "W8-WTB-TF-14",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 14,
    "text": "Funding alone is a business strategy.",
    "correct": "F"
  },
  {
    "id": "W8-WTB-TF-15",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "TF",
    "num": 15,
    "text": "Transferable lessons should focus on mechanisms and conditions.",
    "correct": "T"
  },
  {
    "id": "W8-WTB-MCQ-1",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 1,
    "text": "A common success pattern is:",
    "options": {
      "A": "Customer focus",
      "B": "Ignoring customers",
      "C": "Avoiding data",
      "D": "Ignoring cost"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-2",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 2,
    "text": "Data in successful electronic organisations is often treated as:",
    "options": {
      "A": "An operating asset",
      "B": "Unused paperwork",
      "C": "A legal form only",
      "D": "A warehouse"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-3",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 3,
    "text": "Rapid iteration requires the ability to:",
    "options": {
      "A": "Measure and reverse changes safely",
      "B": "Avoid all changes",
      "C": "Stop testing",
      "D": "Ignore results"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-4",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 4,
    "text": "Cannibalisation means:",
    "options": {
      "A": "A new offer may reduce sales of an existing one",
      "B": "A company buys inventory",
      "C": "A customer returns goods",
      "D": "A server fails"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-5",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 5,
    "text": "Why can growth before economics be dangerous?",
    "options": {
      "A": "Scale multiplies unit losses",
      "B": "Growth removes all costs",
      "C": "Revenue always equals profit",
      "D": "Customers stop buying"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-6",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 6,
    "text": "Traffic becomes a business only when the organisation can:",
    "options": {
      "A": "Capture value from it",
      "B": "Count it",
      "C": "Display it",
      "D": "Increase it"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-7",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 7,
    "text": "A frequent failure pattern is:",
    "options": {
      "A": "Underestimating logistics",
      "B": "Testing demand",
      "C": "Measuring unit economics",
      "D": "Focusing on customers"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-8",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 8,
    "text": "Established organizations may be constrained by:",
    "options": {
      "A": "Legacy systems and existing relationships",
      "B": "Having no assets",
      "C": "Having no customers",
      "D": "No history"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-9",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 9,
    "text": "Established firms are:",
    "options": {
      "A": "Not passive; they can respond",
      "B": "Unable to respond",
      "C": "Always absent",
      "D": "Never affected"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-10",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 10,
    "text": "Why should a case not be copied blindly?",
    "options": {
      "A": "Its conditions may not exist elsewhere",
      "B": "Cases contain no information",
      "C": "Technology cannot transfer",
      "D": "Customers are identical"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-11",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 11,
    "text": "Accumulated data can become:",
    "options": {
      "A": "A barrier competitors cannot easily purchase",
      "B": "A delivery vehicle",
      "C": "A tax",
      "D": "A warehouse"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-12",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 12,
    "text": "Misuse of customer data can damage:",
    "options": {
      "A": "Trust",
      "B": "Bandwidth only",
      "C": "Office space",
      "D": "Product weight"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-13",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 13,
    "text": "Building technology before proving a need is:",
    "options": {
      "A": "A common failure pattern",
      "B": "Always successful",
      "C": "A pricing model",
      "D": "A payment method"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-14",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 14,
    "text": "Funding should not substitute for:",
    "options": {
      "A": "A viable business model",
      "B": "A logo",
      "C": "A website",
      "D": "A meeting"
    },
    "correct": "A"
  },
  {
    "id": "W8-WTB-MCQ-15",
    "week": 8,
    "sourceType": "WTB",
    "sourceLabel": "Week 8 Test Bank",
    "part": "MCQ",
    "num": 15,
    "text": "What transfers best from a case?",
    "options": {
      "A": "Underlying mechanisms and conditions",
      "B": "Only the visible tactic",
      "C": "Only the logo",
      "D": "Only the website design"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-TF-1",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 1,
    "text": "Markets help bring buyers and sellers together.",
    "correct": "T"
  },
  {
    "id": "W9-WTB-TF-2",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 2,
    "text": "Logistics became fully electronic when markets moved online.",
    "correct": "F"
  },
  {
    "id": "W9-WTB-TF-3",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 3,
    "text": "Electronic markets reduce search costs.",
    "correct": "T"
  },
  {
    "id": "W9-WTB-TF-4",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 4,
    "text": "Posted price is one mechanism of price formation.",
    "correct": "T"
  },
  {
    "id": "W9-WTB-TF-5",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 5,
    "text": "Auctions involve buyers bidding upward.",
    "correct": "T"
  },
  {
    "id": "W9-WTB-TF-6",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 6,
    "text": "Reverse auctions involve sellers bidding downward.",
    "correct": "T"
  },
  {
    "id": "W9-WTB-TF-7",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 7,
    "text": "Exchanges require agreed specifications.",
    "correct": "T"
  },
  {
    "id": "W9-WTB-TF-8",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 8,
    "text": "Price transparency can narrow price dispersion.",
    "correct": "T"
  },
  {
    "id": "W9-WTB-TF-9",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 9,
    "text": "Electronic retailing usually has lower return rates because customers inspect goods first.",
    "correct": "F"
  },
  {
    "id": "W9-WTB-TF-10",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 10,
    "text": "Electronic retailing costs can rise with every order picked, packed and delivered.",
    "correct": "T"
  },
  {
    "id": "W9-WTB-TF-11",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 11,
    "text": "The long tail depends on effective search.",
    "correct": "T"
  },
  {
    "id": "W9-WTB-TF-12",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 12,
    "text": "A huge catalogue guarantees long-tail profitability.",
    "correct": "F"
  },
  {
    "id": "W9-WTB-TF-13",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 13,
    "text": "Multi-channel retailing requires aligned measurement.",
    "correct": "T"
  },
  {
    "id": "W9-WTB-TF-14",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 14,
    "text": "Unexplained price differences between channels can frustrate customers.",
    "correct": "T"
  },
  {
    "id": "W9-WTB-TF-15",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "TF",
    "num": 15,
    "text": "Poor product information can contribute to returns.",
    "correct": "T"
  },
  {
    "id": "W9-WTB-MCQ-1",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 1,
    "text": "A key market function is:",
    "options": {
      "A": "Matching buyers and sellers",
      "B": "Removing all logistics",
      "C": "Eliminating trust",
      "D": "Avoiding prices"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-2",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 2,
    "text": "Which market function remained physical?",
    "options": {
      "A": "Logistics",
      "B": "Search",
      "C": "Price comparison",
      "D": "Price formation"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-3",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 3,
    "text": "An auction normally has:",
    "options": {
      "A": "Buyers bidding upward",
      "B": "Sellers bidding downward only",
      "C": "No bids",
      "D": "Fixed prices only"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-4",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 4,
    "text": "A reverse auction has:",
    "options": {
      "A": "Sellers bidding downward",
      "B": "Buyers bidding upward",
      "C": "No sellers",
      "D": "No requirements"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-5",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 5,
    "text": "An exchange requires:",
    "options": {
      "A": "An agreed specification",
      "B": "No standards",
      "C": "Only one seller",
      "D": "No buyers"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-6",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 6,
    "text": "Transparency generally causes buyers to:",
    "options": {
      "A": "Compare more alternatives",
      "B": "Compare fewer alternatives",
      "C": "Stop searching",
      "D": "Ignore price"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-7",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 7,
    "text": "Electronic retailing differs from shops because:",
    "options": {
      "A": "Inspection usually occurs after purchase",
      "B": "There are no deliveries",
      "C": "Returns disappear",
      "D": "Costs are always fixed"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-8",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 8,
    "text": "A high return rate can reflect:",
    "options": {
      "A": "Inability to inspect before purchase",
      "B": "Too much physical inspection",
      "C": "No customers",
      "D": "No products"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-9",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 9,
    "text": "The long tail is useful when:",
    "options": {
      "A": "Search works and per-item costs are manageable",
      "B": "Customers cannot search",
      "C": "Storage is unlimited for free",
      "D": "Nothing sells"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-10",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 10,
    "text": "Poor search in a huge catalogue means:",
    "options": {
      "A": "The retailer carries tail costs without enough revenue",
      "B": "Every item sells",
      "C": "Returns disappear",
      "D": "Demand doubles"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-11",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 11,
    "text": "Multi-channel retailing should provide:",
    "options": {
      "A": "A consistent view of inventory and customers",
      "B": "Separate conflicting systems",
      "C": "Different customers only",
      "D": "No returns"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-12",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 12,
    "text": "If a branch gets no credit for online collection, staff may:",
    "options": {
      "A": "Decline to promote it",
      "B": "Always promote it",
      "C": "Stop selling products",
      "D": "Increase online credit"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-13",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 13,
    "text": "Price differences are easier to accept when:",
    "options": {
      "A": "The reason is clear",
      "B": "They are unexplained",
      "C": "They change randomly",
      "D": "They are hidden"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-14",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 14,
    "text": "Better product information can:",
    "options": {
      "A": "Reduce wrong purchases and returns",
      "B": "Increase uncertainty",
      "C": "Remove all delivery costs",
      "D": "Stop customers searching"
    },
    "correct": "A"
  },
  {
    "id": "W9-WTB-MCQ-15",
    "week": 9,
    "sourceType": "WTB",
    "sourceLabel": "Week 9 Test Bank",
    "part": "MCQ",
    "num": 15,
    "text": "Electronic retailing fulfilment includes:",
    "options": {
      "A": "Picking, packing and delivery",
      "B": "Only advertising",
      "C": "Only payment",
      "D": "Only product design"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-TF-1",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 1,
    "text": "Online customers can be observed more continuously than shop customers.",
    "correct": "T"
  },
  {
    "id": "W10-WTB-TF-2",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 2,
    "text": "Information search online can use sources outside the seller's control.",
    "correct": "T"
  },
  {
    "id": "W10-WTB-TF-3",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 3,
    "text": "Trust can be prior to price comparison.",
    "correct": "T"
  },
  {
    "id": "W10-WTB-TF-4",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 4,
    "text": "All abandonment represents a lost sale.",
    "correct": "F"
  },
  {
    "id": "W10-WTB-TF-5",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 5,
    "text": "Unexpected late costs can cause abandonment.",
    "correct": "T"
  },
  {
    "id": "W10-WTB-TF-6",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 6,
    "text": "Compulsory registration can create friction.",
    "correct": "T"
  },
  {
    "id": "W10-WTB-TF-7",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 7,
    "text": "Reviews can influence purchase decisions.",
    "correct": "T"
  },
  {
    "id": "W10-WTB-TF-8",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 8,
    "text": "A generous returns policy can reduce perceived purchase risk.",
    "correct": "T"
  },
  {
    "id": "W10-WTB-TF-9",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 9,
    "text": "Traffic tells a retailer why customers behave as they do",
    "correct": "F"
  },
  {
    "id": "W10-WTB-TF-10",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 10,
    "text": "Searches returning no results can reveal unmet demand.",
    "correct": "T"
  },
  {
    "id": "W10-WTB-TF-11",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 11,
    "text": "Measurement shows what happened but not always why.",
    "correct": "T"
  },
  {
    "id": "W10-WTB-TF-12",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 12,
    "text": "Customer data should be collected only for a stated purpose.",
    "correct": "T"
  },
  {
    "id": "W10-WTB-TF-13",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 13,
    "text": "Data should be protected because breaches can harm customers",
    "correct": "T"
  },
  {
    "id": "W10-WTB-TF-14",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 14,
    "text": "Legality alone settles whether a data use is acceptable to customers.",
    "correct": "F"
  },
  {
    "id": "W10-WTB-TF-15",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "TF",
    "num": 15,
    "text": "Trust can be strengthened by responsive handling of problems.",
    "correct": "T"
  },
  {
    "id": "W10-WTB-MCQ-1",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 1,
    "text": "The first stage of a purchase decision is:",
    "options": {
      "A": "Need recognition",
      "B": "Payment",
      "C": "Delivery",
      "D": "Return"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-2",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 2,
    "text": "Online information search is often:",
    "options": {
      "A": "Extensive and rapid",
      "B": "Impossible",
      "C": "Controlled entirely by sellers",
      "D": "Only offline"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-3",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 3,
    "text": "Customers may compare:",
    "options": {
      "A": "Price and specifications across sellers",
      "B": "Only store colors",
      "C": "Only employee names",
      "D": "Nothing"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-4",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 4,
    "text": "A common abandonment cause is:",
    "options": {
      "A": "Unexpected costs",
      "B": "Clear pricing",
      "C": "Fast pages",
      "D": "Easy payment"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-5",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 5,
    "text": "Compulsory registration can:",
    "options": {
      "A": "Create friction",
      "B": "Always improve conversion",
      "C": "Remove all risk",
      "D": "Guarantee trust"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-6",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 6,
    "text": "Trust is important because:",
    "options": {
      "A": "A distrusted seller may not reach price comparison",
      "B": "It replaces products",
      "C": "It removes delivery",
      "D": "It sets tax"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-7",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 7,
    "text": "Which can build trust?",
    "options": {
      "A": "Clear identity and contact information",
      "B": "Hidden terms",
      "C": "No address",
      "D": "Slow support"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-8",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 8,
    "text": "Reviews are a form of:",
    "options": {
      "A": "Social proof",
      "B": "Encryption",
      "C": "Hosting",
      "D": "Procurement"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-9",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 9,
    "text": "A conversion rate measures:",
    "options": {
      "A": "The proportion completing a purchase",
      "B": "Why everyone leaves",
      "C": "Delivery speed",
      "D": "Inventory accuracy"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-10",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 10,
    "text": "A search with no results can show:",
    "options": {
      "A": "Unmet customer demand",
      "B": "No demand",
      "C": "Successful fulfillment",
      "D": "A completed sale"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-11",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 11,
    "text": "Measurement usually tells us:",
    "options": {
      "A": "What happened more clearly than why",
      "B": "Why customers always leave",
      "C": "Everything about motives",
      "D": "No behavior"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-12",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 12,
    "text": "Data minimization means:",
    "options": {
      "A": "Holding no more data than needed for the purpose",
      "B": "Collecting everything",
      "C": "Selling all data",
      "D": "Deleting all data immediately"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-13",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 13,
    "text": "A responsible data practice should:",
    "options": {
      "A": "Inform customers what is collected and why",
      "B": "Hide collection",
      "C": "Ignore security",
      "D": "Collect without purpose"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-14",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 14,
    "text": "A restrictive returns policy may:",
    "options": {
      "A": "Reduce sales by more than it saves",
      "B": "Always increase sales",
      "C": "Have no effect",
      "D": "Remove all returns"
    },
    "correct": "A"
  },
  {
    "id": "W10-WTB-MCQ-15",
    "week": 10,
    "sourceType": "WTB",
    "sourceLabel": "Week 10 Test Bank",
    "part": "MCQ",
    "num": 15,
    "text": "When a customer problem is handled well, it can:",
    "options": {
      "A": "Increase trust",
      "B": "Always reduce trust",
      "C": "Remove the need for service",
      "D": "Stop future purchases"
    },
    "correct": "A"
  }
];
