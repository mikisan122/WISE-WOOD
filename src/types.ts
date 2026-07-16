export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: "Arquitectura" | "Renders" | "Carpintería";
  image: string;
  description: string;
  type: string;
  client: string;
  location: string;
  year: string;
  area?: string;
  materials?: string[];
  colors?: { name: string; hex: string }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Will map to Lucide icons
  details: string[];
}

export interface WorkStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}
