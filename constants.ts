import { Category, MenuItem } from './types';


export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 1,
    name: "حمص باللحمة",
    description: "حمص كريمي مغطى بقطع لحم الضأن والصنوبر المحمص وزيت الزيتون البكر.",
    price: "25 ر.س",
    category: Category.STARTERS,
    image: "https://picsum.photos/id/1080/400/300",
    popular: true
  },
  {
    id: 2,
    name: "متبل باذنجان",
    description: "باذنجان مشوي مهروس مع الطحينة والليمون والثوم.",
    price: "20 ر.س",
    category: Category.STARTERS,
    image: "https://picsum.photos/id/1060/400/300"
  },
  {
    id: 3,
    name: "سلطة فتوش",
    description: "خضروات طازجة مع الخبز المقلي ودبس الرمان.",
    price: "22 ر.س",
    category: Category.STARTERS,
    image: "https://picsum.photos/id/1062/400/300"
  },
  
  // Mains
  {
    id: 4,
    name: "مشاوي مشكلة",
    description: "تشكيلة فاخرة من الكباب، الشيش طاووق، وريش الغنم تقدم مع الأرز.",
    price: "85 ر.س",
    category: Category.MAINS,
    image: "https://picsum.photos/id/1069/400/300",
    popular: true
  },
  {
    id: 5,
    name: "كبسة لحم نعيمي",
    description: "أرز طويل الحبة مطبوخ مع لحم النعيمي الطازج والبهارات الخاصة.",
    price: "70 ر.س",
    category: Category.MAINS,
    image: "https://picsum.photos/id/1070/400/300"
  },
  {
    id: 6,
    name: "منسف أردني",
    description: "لحم ضأن مطبوخ بالجميد الكركي الأصلي يقدم على خبز الشراك والأرز.",
    price: "90 ر.س",
    category: Category.MAINS,
    image: "https://picsum.photos/id/1084/400/300",
    popular: true
  },

  // Desserts
  {
    id: 7,
    name: "كنافة نابلسية",
    description: "كنافة خشنة بالجبنة الساخنة والقطر والفستق الحلبي.",
    price: "28 ر.س",
    category: Category.DESSERTS,
    image: "https://picsum.photos/id/1063/400/300",
    popular: true
  },
  {
    id: 8,
    name: "أم علي",
    description: "رقائق عجين بالحليب والمكسرات والقشطة الطازجة.",
    price: "25 ر.س",
    category: Category.DESSERTS,
    image: "https://picsum.photos/id/1059/400/300"
  },

  // Drinks
  {
    id: 9,
    name: "عصير ليمون بالنعناع",
    description: "عصير طازج ومنعش محضر عند الطلب.",
    price: "18 ر.س",
    category: Category.DRINKS,
    image: "https://picsum.photos/id/1045/400/300"
  },
  {
    id: 10,
    name: "قهوة عربية",
    description: "دلة قهوة عربية بالهيل والزعفران تقدم مع التمر.",
    price: "35 ر.س",
    category: Category.DRINKS,
    image: "https://picsum.photos/id/1039/400/300"
  }
];

export const APP_NAME = "زيتون وزعتر";
export const APP_DESCRIPTION = "أصالة المذاق العربي بلمسة عصرية";
