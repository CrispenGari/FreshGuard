export const SERVER_BASE_URL = `http://192.168.250.128:8000/api/v1/product`;
export const IMAGE_BASE_URL = `${SERVER_BASE_URL}/storage`;

export const COLORS = {
  main: "#D0E7E6",
  primary: "#95CCDD",
  secondary: "#4274D9",
  tertiary: "#293681",
  black: "#000000",
  white: "#ffffff",
  red: "#FF0000",
  gray: "#E8EDF2",
  transparent: "transparent",
};

export const PLOT_COLORS = [
  "#FF8383",
  "#FFF574",
  "#A1D6CB",
  "#A19AD3",
  "#6FAF4F",
  "#F2D479",
  "#D97A2B",
  "#C44A3A",
];
export const Fonts = {
  "JosefinSans-Bold": require("@/assets/fonts/JosefinSans-Bold.ttf"),
  "JosefinSans-Regular": require("@/assets/fonts/JosefinSans-Regular.ttf"),
  "JosefinSans-Italic": require("@/assets/fonts/JosefinSans-Italic.ttf"),
  "JosefinSans-BoldItalic": require("@/assets/fonts/JosefinSans-BoldItalic.ttf"),
};
export const FONTS = {
  regular: "JosefinSans-Regular",
  bold: "JosefinSans-Bold",
  italic: "JosefinSans-Italic",
  boldItalic: "JosefinSans-BoldItalic",
};

export const IMAGES = {
  background: require("@/assets/images/background.png"),
  logo: require("@/assets/images/icon.png"),
};

export const STORAGE_NAME = {
  SETTINGS: "freshguard:settings",
  HISTORY: "freshguard:history",
};

export const relativeTimeObject = {
  future: "in %s",
  past: "%s",
  s: "now",
  m: "1m",
  mm: "%dm",
  h: "1h",
  hh: "%dh",
  d: "1d",
  dd: "%dd",
  M: "1M",
  MM: "%dM",
  y: "1y",
  yy: "%dy",
};
export const APP_NAME = "Fresh Guard";

export const LANDING_MESSAGES = [
  {
    id: 1,
    image: require("@/assets/images/0.png"),
    title: "Freshness Checks Made Simple",
    message:
      "Fresh Guard helps assess the quality of fresh produce using AI, making it easier to identify products that are fresh, damaged, or likely rotten before they reach customers.",
  },
  {
    id: 2,
    image: require("@/assets/images/1.png"),
    title: "Capture, Upload, and Analyze",
    message:
      "Take a product photo or upload one from your device. The app uses image-based prediction to support fast quality assessment for fruits and vegetables.",
  },
  {
    id: 3,
    image: require("@/assets/images/2.png"),
    title: "Detect Product Condition",
    message:
      "Fresh Guard identifies the product category and checks whether it appears fresh or rotten, helping improve sorting decisions in retail, storage, and supply chains.",
  },
  {
    id: 4,
    image: require("@/assets/images/3.png"),
    title: "Growing With More Products",
    message:
      "The app currently supports selected produce such as apples, bananas, oranges, tomatoes, and carrots, with future expansion planned for more retail product categories.",
  },
];
