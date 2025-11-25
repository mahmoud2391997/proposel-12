export enum Category {
  STARTERS = 'مقبلات',
  MAINS = 'أطباق رئيسية',
  DESSERTS = 'حلويات',
  DRINKS = 'مشروبات'
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: Category;
  image: string;
  popular?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
}