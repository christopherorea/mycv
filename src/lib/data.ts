
import type { PortfolioData } from "@/lib/types";
import jsonData from "../data.json";

// Cast the imported JSON data to the PortfolioData type to ensure type safety.
const portfolioData: PortfolioData = jsonData as PortfolioData;

// Export the entire typed data object.
export const PORTFOLIO_DATA: PortfolioData = portfolioData;

// Site configuration
export const siteConfig = {
  brandName: "@THCOOKIEH",
  sections: [
    { id: "case-studies", label: "Case Studies" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "awards", label: "Recognition" }
  ]
};
