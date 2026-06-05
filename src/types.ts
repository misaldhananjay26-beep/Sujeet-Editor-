export interface Reel {
  id: string;
  url: string;
  thumbnailUrl?: string;
  createdAt: number;
}

export interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
  approved: boolean;
  createdAt: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  service?: string;
  message: string;
  createdAt: number;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: "photo" | "ai" | "video";
  imageUrl: string;
  createdAt: number;
}
