export type Product = {
    id: string;
    title: string;
    slug: string;
    category: string; // slug دسته
    price: number;
    oldPrice?: number;
    offPercent?: number;
    image: string;
    rate?: number;
    sizes: string[];
    colors: string[];
  };
  
  export const categoryMap: Record<string, { title: string }> = {
    suits: { title: "کت و شلوار" },
    shirts: { title: "پیراهن" },
    shoes: { title: "کفش و کتونی" },
    hoodie: { title: "هودی و دورس" },
    accessories: { title: "اکسسوری" },
  };
  
  export const products: Product[] = [
    {
      id: "1",
      title: "کت و شلوار مردانه کلاسیک",
      slug: "classic-suit",
      category: "suits",
      price: 2280000,
      oldPrice: 2970000,
      offPercent: 30,
      rate: 5,
      sizes: ["M", "L", "XL"],
      colors: ["مشکی", "سرمه‌ای"],
      image: "https://images.unsplash.com/photo-1520975682031-a2d96d2d7a28?fm=jpg&q=80&w=900",
    },
    {
      id: "2",
      title: "کت تک مردانه شیک",
      slug: "single-blazer",
      category: "suits",
      price: 1980000,
      oldPrice: 2350000,
      offPercent: 16,
      rate: 4,
      sizes: ["M", "L"],
      colors: ["طوسی", "مشکی"],
      image: "https://images.unsplash.com/photo-1520975958225-9bcd2c1e03a7?fm=jpg&q=80&w=900",
    },
    {
      id: "3",
      title: "پیراهن مردانه سفید رسمی",
      slug: "white-shirt",
      category: "shirts",
      price: 990000,
      oldPrice: 1170000,
      offPercent: 15,
      rate: 4,
      sizes: ["M", "L", "XL"],
      colors: ["سفید"],
      image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?fm=jpg&q=80&w=900",
    },
    {
      id: "4",
      title: "کتونی روزمره",
      slug: "daily-sneaker",
      category: "shoes",
      price: 997000,
      rate: 4,
      sizes: ["41", "42", "43"],
      colors: ["سفید", "مشکی"],
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?fm=jpg&q=80&w=900",
    },
    {
      id: "5",
      title: "کفش رسمی چرمی",
      slug: "leather-shoe",
      category: "shoes",
      price: 1870000,
      oldPrice: 2190000,
      offPercent: 14,
      rate: 5,
      sizes: ["41", "42", "43", "44"],
      colors: ["مشکی", "قهوه‌ای"],
      image: "https://images.unsplash.com/photo-1528701800489-20be3c28b1a1?fm=jpg&q=80&w=900",
    },
    {
      id: "6",
      title: "هودی مردانه ساده",
      slug: "basic-hoodie",
      category: "hoodie",
      price: 890000,
      rate: 4,
      sizes: ["M", "L", "XL"],
      colors: ["مشکی", "سبز"],
      image: "https://images.unsplash.com/photo-1520975958225-9bcd2c1e03a7?fm=jpg&q=80&w=900",
    },
  ];
  