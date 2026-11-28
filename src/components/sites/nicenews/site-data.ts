export type Story = {
  section: string;
  slug: string;
  title: string;
  category: string;
  categoryPath: string;
  excerpt?: string;
  date?: string;
  author?: string;
  image?: string;
  tag?: string;
};

export const categories = [
  { name: "Culture", path: "/category/culture" },
  { name: "Environment", path: "/category/environment" },
  { name: "Health", path: "/category/health-and-wellness" },
  { name: "Humanity", path: "/category/humanity" },
  { name: "Lifestyle", path: "/category/lifestyle" },
  { name: "Science", path: "/category/science" },
  { name: "Sports", path: "/category/sports" },
  { name: "Tech", path: "/category/innovation" },
] as const;

const media = "https://media.nicenews.com/s3:inbox-media-offload.nicenews.com/wp-content/uploads/2026/11";

export const stories: Story[] = [
  {
    section: "lifestyle",
    slug: "useful-stocking-stuffers-2026",
    title: "Stocking Stuffers Under $25 Your Loved Ones Will Actually Use",
    category: "Lifestyle",
    categoryPath: "/category/lifestyle",
  },
  {
    section: "culture",
    slug: "macys-thanksgiving-day-parade-turns-100",
    title: "Macy’s Thanksgiving Day Parade Turns 100: See This Year’s 9 New Balloons",
    category: "Culture",
    categoryPath: "/category/culture",
  },
  {
    section: "humanity",
    slug: "how-to-be-grateful-to-someone-when-you-really-dont-want-to",
    title: "How to Be Grateful to Someone — Even When You Really Don’t Want to",
    category: "Humanity",
    categoryPath: "/category/humanity",
  },
  {
    section: "environment",
    slug: "how-paying-attention-nature-background-noise-can-reveal-animal-secrets",
    title: "“I Heard a Barnacle”: How Paying Attention to Nature’s Background Noise Can Reveal Animal Secrets",
    category: "Environment",
    categoryPath: "/category/environment",
  },
  {
    section: "humanity",
    slug: "diy-festive-english-pub-display",
    title: "Landlord Spends Thousands on Festive DIY Pub Display to Cheer Up Locals",
    category: "Humanity",
    categoryPath: "/category/humanity",
    date: "11/26/2026",
    author: "SWNS",
    image: `${media}/landlord-spent-1637076.jpg`,
    excerpt:
      "The Christmas spirit is alive and well within one landlord who spent upward of $6,500 on creating a festive display on the front of his pub — all to cheer up his town’s locals. Christian...",
  },
  {
    section: "environment",
    slug: "weather-photographer-of-the-year-2026",
    title: "2026 Weather Photographer of the Year Winners Showcase Awe-Inspiring Power of Nature",
    category: "Environment",
    categoryPath: "/category/environment",
    image: `${media}/header_scottish-loch-r-1636953.jpg?width=768`,
  },
  {
    section: "humanity",
    slug: "nice-news-readers-shared-family-holiday-traditions",
    title: "Nice News Readers Shared Their Favorite Family Holiday Traditions — Read the Sweet Responses",
    category: "Humanity",
    categoryPath: "/category/humanity",
  },
  {
    section: "culture",
    slug: "how-to-say-hello-different-languages",
    title: "Halló! Habari! Learn How to Say Hello in 25 Different Languages",
    category: "Culture",
    categoryPath: "/category/culture",
    date: "11.20.26",
    author: "Rebekah Brandes",
    image: `${media}/GettyImages-1353820988.jpg?width=1024`,
    excerpt:
      "In 1973, American brothers Michael and Brian McCormack mailed 1,360 letters in seven languages to government leaders across the globe, encouraging them to participate in the inaugural World Hello Day.",
  },
  {
    section: "humanity",
    slug: "womans-wwii-heroism-revealed",
    title: "Woman’s WWII Heroism Revealed Decades After Her Death Thanks to 79-Year-Old Niece: “I Wanted Her Story to Be Told”",
    category: "Humanity",
    categoryPath: "/category/humanity",
  },
  {
    section: "environment",
    slug: "nature-photographer-of-the-year-2026",
    title: "Lily Pad Pic Wins Nature Photographer of the Year Award, a “Rare” Honor for Plant Imagery",
    category: "Environment",
    categoryPath: "/category/environment",
  },
  {
    section: "culture",
    slug: "feel-good-streaming-tv-shows",
    title: "Feel-Good TV Favorites: 30 Streaming Shows That’ll Brighten Your Day",
    category: "Culture",
    categoryPath: "/category/culture",
  },
  {
    section: "science",
    slug: "how-the-physics-and-chemistry-of-glassblowing-work",
    title: "I’m an Artist Who Works With Glass — Here’s How the Physics and Chemistry of Glassblowing Work",
    category: "Science",
    categoryPath: "/category/science",
  },
  {
    section: "lifestyle",
    slug: "practical-and-whimsical-gifts-people-hard-to-shop-for-2026",
    title: "15 Practical (and Not So Practical) Gifts for People Who Are Hard to Shop for",
    category: "Lifestyle",
    categoryPath: "/category/lifestyle",
  },
  {
    section: "culture",
    slug: "heirloom-collage-preserve-kids-art",
    title: "An Artist Created a Collage With Her Kids’ Drawings — Now She Helps Fellow Parents Make Their Own",
    category: "Culture",
    categoryPath: "/category/culture",
  },
  {
    section: "humanity",
    slug: "josh-liljenquist-helped-azeza-kasham-gigi-breadiy-lafore-disease",
    title: "Kindness Content Creator Helped Raise $600K for a Family in Need: “He Restored My Faith in Humanity”",
    category: "Humanity",
    categoryPath: "/category/humanity",
    tag: "Exclusive",
    date: "11.13.26",
    author: "Rebekah Brandes",
    image: `${media}/Image-from-iOS-1-1.jpg?width=768`,
    excerpt:
      "Lafora disease is a rare genetic condition that typically affects kids and adolescents, causing frequent seizures and the gradual loss of cognitive function. There is no cure, so the focus for many pa",
  },
  {
    section: "culture",
    slug: "artist-sketches-landmarks-london-tube-station",
    title: "Artist Is on a Mission to Sketch Landmarks at Every London Tube Station — See What He’s Done So Far",
    category: "Culture",
    categoryPath: "/category/culture",
    image: `${media}/hero.jpg?width=768`,
  },
  {
    section: "health-and-wellness",
    slug: "most-walkable-cities-america-2026",
    title: "Hoboken, New Jersey, Named Most Walkable City in America for 2026 — See the Rest of the List",
    category: "Health",
    categoryPath: "/category/health-and-wellness",
    image: `${media}/A1_111226.jpg?width=768`,
  },
  {
    section: "lifestyle",
    slug: "overlooked-benefits-small-spaces-design-tips",
    title: "The Overlooked Benefits of Small Spaces, and Tips for Making the Most of Yours",
    category: "Lifestyle",
    categoryPath: "/category/lifestyle",
    image: `${media}/GettyImages-2299580850.jpg?width=768`,
  },
  {
    section: "environment",
    slug: "close-up-photographer-of-the-year-eighth-edition",
    title: "Zoom In: 12 Standouts From the Close-Up Photographer of the Year Shortlist",
    category: "Environment",
    categoryPath: "/category/environment",
    image: `${media}/Animals-Sarthak-Agrawal-Golden-dust.jpg?width=768`,
  },
  {
    section: "humanity",
    slug: "generous-paternal-leave-policies-improve-maternal-newborn-health-family-finances-workplace-equality",
    title: "Generous Paternal Leave Policies Improve Maternal and Newborn Health, Family Finances, and Workplace Equality",
    category: "Humanity",
    categoryPath: "/category/humanity",
    image: `${media}/A3_11102026.jpeg?width=768`,
  },
  {
    section: "environment",
    slug: "real-life-babe-rescued-newborn-piglet-farm-sanctuary",
    title: "Real-Life “Babe”: Newborn Piglet Rescued From Roadside Is Now a Beloved Resident at Farm Animal Sanctuary",
    category: "Environment",
    categoryPath: "/category/environment",
    image: `${media}/real-life-babe-1619337.jpg?width=768`,
  },
];

export function storyPath(story: Story) {
  return `/${story.section}/${story.slug}`;
}

export function findStory(section: string, slug: string) {
  return stories.find((story) => story.section === section && story.slug === slug);
}

export function storiesForCategory(path: string) {
  if (path === "/category/exclusive") {
    return stories.filter((story) => story.tag === "Exclusive");
  }
  return stories.filter((story) => story.categoryPath === path);
}

export const team = [
  { name: "Natalie Stone", role: "Managing Editor" },
  { name: "Ally Mauch", role: "Associate Editor" },
  { name: "Rebekah Brandes", role: "Assistant Editor" },
  { name: "Stephanie Friedman", role: "Staff Writer" },
  { name: "Marika Price Spitulski", role: "Writer" },
];

export const faqs = [
  {
    question: "How do I sign up for Nice News?",
    answer:
      "You can sign up for our daily newsletter here. After you’ve subscribed, your first edition will arrive in your inbox the next morning. We’re excited to have you in our community!",
  },
  {
    question: "Is Nice News free?",
    answer: "Yes. Nice News is free for all readers.",
  },
  {
    question: "Where can I send feedback?",
    answer:
      "We welcome feedback from our readers, and appreciate you taking the time to share it with us. If you have a question or comment, or simply want to say hello to our editorial team, visit our Contact Us page.",
  },
  {
    question: "Can I submit a story to Nice News?",
    answer:
      "We welcome any and all story submissions. These submissions are what make the Nice News community and our daily editions so great.",
  },
  {
    question: "Can I change which emails I receive?",
    answer:
      "Yes, you can change which emails you would like to receive by clicking ‘Receive less emails’ in the footer of any email. We do not currently offer the ability to change when you receive emails, but you can select the ones that you enjoy the most.",
  },
  {
    question: "How do I unsubscribe?",
    answer:
      "You can unsubscribe anytime by clicking the ‘Unsubscribe’ link on the bottom of an email in your inbox.",
  },
  {
    question: "How do I switch my email address?",
    answer:
      "We welcome feedback from our readers, and appreciate you taking the time to share it with us. If you have a question or comment, or simply want to say hello to our editorial team, visit our Contact Us page.",
  },
  {
    question: "Are you affiliated with a political party?",
    answer:
      "No, Nice News is nonpartisan in all of our reporting. We strive to ensure the content we feature is unbiased and appeals to a wide audience, so everyone feels like they have a seat at the table.",
  },
  {
    question: "Do you have social media?",
    answer:
      "Yes, Nice News is on social media! If you’d like to add more positivity to your daily news feed and see more of the uplifting content we’re known for, follow us on Instagram, X, Facebook, and LinkedIn.",
  },
  {
    question: "Can I advertise my brand on Nice News?",
    answer:
      "Yes! Nice News wouldn’t exist without the support of our amazing sponsors. If you’d like to get a message in front of our audience, you can submit an inquiry on our Advertise With Us page.",
  },
];

export const notes = [
  {
    quote:
      "Just signed up for your daily emails last week, and I already feel an improvement in my quality of life. This is amazing what your outlet/company is doing, and feels like such a breath of fresh air.",
    by: "nicole p.",
  },
  {
    quote:
      "I am glad to be able to listen to your uplifting emails. Being totally blind and having lost a daughter and wife as well, your stories are quite positive. Thanks!",
    by: "josel c.",
  },
  {
    quote:
      "It is sooooo refreshing! I find it’s my first read of the day with my coffee. Leaves me in an upbeat mood.",
    by: "nice news subscriber",
  },
  {
    quote:
      "Dear Nice News Team, Please keep up this uplifting news feed! Such a change from the usual news. Makes me remember that our world is a beautiful place. Thank you!",
    by: "lorraine c",
  },
];
