export type NavigationItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavigationItem[];
};

export type ServiceCategory = {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
};

export type PortfolioImage = {
  src: string;
  alt: string;
  category: string;
};

export type PortfolioProject = {
  id: string;
  slug: string;
  title: string;
  category: string;
  location?: string;
  description: string;
  coverImage: string;
  images: PortfolioImage[];
};
