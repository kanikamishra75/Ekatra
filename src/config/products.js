export const PRODUCTS = [
  {
    id: "p1",
    name: "Campus Black Running Shoes",
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600",
    description: "Premium mesh upper with responsive cushioning for all-day comfort.",
    sellers: [
      { id: "s1", name: "RetailNet", price: 1199, stock: 15, rating: 4.2, isAssured: true },
      { id: "s2", name: "ShoeWorld", price: 1299, stock: 5, rating: 4.5, isAssured: false },
      { id: "s3", name: "SuperComNet", price: 1150, stock: 0, rating: 3.8, isAssured: true }
    ]
  },
  {
    id: "p2",
    name: "Classic Denim Jacket",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=600",
    description: "Vintage washed denim with heavy-duty metal buttons and four pockets.",
    sellers: [
      { id: "s1", name: "FashionTrend", price: 2499, stock: 10, rating: 4.0, isAssured: true },
      { id: "s4", name: "ApparelHub", price: 2199, stock: 20, rating: 4.3, isAssured: true }
    ]
  },
  {
    id: "p3",
    name: "Minimalist Analog Watch",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600",
    description: "Sleek stainless steel case with a genuine leather strap.",
    sellers: [
      { id: "s1", name: "RetailNet", price: 3999, stock: 8, rating: 4.7, isAssured: true },
      { id: "s5", name: "TimeKeepers", price: 3850, stock: 12, rating: 4.6, isAssured: false }
    ]
  },
  // WATCHES (Remaining 4 for total 5)
  {
    id: "watch-2",
    name: "Titan Neo IV Chronograph",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=600",
    description: "Multi-functional chronograph with leather strap.",
    sellers: [{ id: "s1", name: "RetailNet", price: 5495, stock: 10, rating: 4.5, isAssured: true }]
  },
  {
    id: "watch-3",
    name: "Fossil Gen 6 Smartwatch",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1544117518-30df578096a4?auto=format&fit=crop&q=80&w=600",
    description: "Next-gen smart features with classic design.",
    sellers: [{ id: "s2", name: "ShoeWorld", price: 18495, stock: 4, rating: 4.8, isAssured: true }]
  },
  {
    id: "watch-4",
    name: "Casio G-Shock Digital",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&q=80&w=600",
    description: "Tough solar-powered digital watch for outdoors.",
    sellers: [{ id: "s5", name: "TimeKeepers", price: 7995, stock: 20, rating: 4.9, isAssured: false }]
  },
  {
    id: "watch-5",
    name: "Fastrack Limitless FS1",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=600",
    description: "Trendy digital watch with multiple sports modes.",
    sellers: [{ id: "s1", name: "RetailNet", price: 1995, stock: 50, rating: 4.1, isAssured: true }]
  },
  // SHIRTS (10 Total)
  {
    id: "shirt-1",
    name: "Peter England Slim Fit White Shirt",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600",
    description: "Formal white shirt for office wear.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 899, stock: 25, rating: 4.2, isAssured: true }]
  },
  {
    id: "shirt-2",
    name: "Roadster Checked Casual Shirt",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=600",
    description: "Stylish red and black check pattern.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 649, stock: 40, rating: 3.9, isAssured: true }]
  },
  {
    id: "shirt-3",
    name: "U.S. Polo Assn. Solid Cotton Shirt",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=600",
    description: "Premium cotton shirt with brand logo.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 1499, stock: 15, rating: 4.4, isAssured: true }]
  },
  {
    id: "shirt-4",
    name: "Highlander Printed Casual Shirt",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=600",
    description: "Floral print shirt for summer vibes.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 549, stock: 30, rating: 3.8, isAssured: true }]
  },
  {
    id: "shirt-5",
    name: "Raymond Regular Fit Formal",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd15e?auto=format&fit=crop&q=80&w=600",
    description: "High-quality formal shirt for weddings.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 2199, stock: 10, rating: 4.6, isAssured: true }]
  },
  {
    id: "shirt-6",
    name: "Mast & Harbour Mandarin Collar",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=600",
    description: "Chinese collar shirt in olive green.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 799, stock: 18, rating: 4.1, isAssured: true }]
  },
  {
    id: "shirt-7",
    name: "Flying Machine Denim Shirt",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&q=80&w=600",
    description: "Classic denim shirt with snap buttons.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 1299, stock: 12, rating: 4.3, isAssured: true }]
  },
  {
    id: "shirt-8",
    name: "WROGN Henley T-Shirt",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&q=80&w=600",
    description: "Cool henley neck casual wear.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 899, stock: 55, rating: 4.0, isAssured: true }]
  },
  {
    id: "shirt-9",
    name: "Allen Solly Polo Shirt",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1594932224828-b4b059b6f6f9?auto=format&fit=crop&q=80&w=600",
    description: "The classic Friday Dressing polo.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 1099, stock: 30, rating: 4.2, isAssured: true }]
  },
  {
    id: "shirt-10",
    name: "H&M Relaxed Fit Shirt",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1563630423918-b58f07336ac9?auto=format&fit=crop&q=80&w=600",
    description: "Linen blend shirt for maximum comfort.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 1499, stock: 5, rating: 4.5, isAssured: true }]
  },
  // JEANS (10 Total)
  {
    id: "jeans-1",
    name: "Levi's 511 Slim Fit",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=600",
    description: "The original slim fit blue jeans.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 2999, stock: 20, rating: 4.7, isAssured: true }]
  },
  {
    id: "jeans-2",
    name: "Wrangler Relaxed Straight",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1604176354204-926873ff34b1?auto=format&fit=crop&q=80&w=600",
    description: "Comfortable straight cut jeans.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 1899, stock: 15, rating: 4.3, isAssured: true }]
  },
  {
    id: "jeans-3",
    name: "Pepe Jeans Skinny Fit",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=600",
    description: "Stretchable skinny fit black jeans.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 2499, stock: 10, rating: 4.1, isAssured: true }]
  },
  {
    id: "jeans-4",
    name: "Killer Tapered Fit",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&q=80&w=600",
    description: "Modern tapered look in dark indigo.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 1599, stock: 25, rating: 3.9, isAssured: true }]
  },
  {
    id: "jeans-5",
    name: "Jack & Jones Ripped Jeans",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1565084888279-aff9969671fb?auto=format&fit=crop&q=80&w=600",
    description: "Edgy ripped pattern for a bold look.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 3499, stock: 8, rating: 4.4, isAssured: true }]
  },
  {
    id: "jeans-6",
    name: "Roadster Jogger Jeans",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?auto=format&fit=crop&q=80&w=600",
    description: "Elastic waist and hem for comfort.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 1299, stock: 30, rating: 4.0, isAssured: true }]
  },
  {
    id: "jeans-7",
    name: "Spykar Low Rise Skinny",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1514315384763-ba401779410f?auto=format&fit=crop&q=80&w=600",
    description: "Faded blue low-rise fit.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 2199, stock: 12, rating: 4.2, isAssured: true }]
  },
  {
    id: "jeans-8",
    name: "Mufti Bootcut Jeans",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=600",
    description: "Vintage bootcut style jeans.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 2799, stock: 5, rating: 4.5, isAssured: true }]
  },
  {
    id: "jeans-9",
    name: "American Eagle Cargo Jeans",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?auto=format&fit=crop&q=80&w=600",
    description: "Jeans with multiple cargo pockets.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 3999, stock: 7, rating: 4.8, isAssured: true }]
  },
  {
    id: "jeans-10",
    name: "United Colors of Benetton White Jeans",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1520006403993-4fd237d11ca2?auto=format&fit=crop&q=80&w=600",
    description: "Clean white denim for summer styling.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 2599, stock: 10, rating: 4.0, isAssured: true }]
  },
  // DRESSES FOR WOMEN (10 Total)
  {
    id: "dress-1",
    name: "Berrylush Floral A-Line Dress",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=600",
    description: "Beautiful floral print A-line dress.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 799, stock: 20, rating: 4.2, isAssured: true }]
  },
  {
    id: "dress-2",
    name: "Libas Printed Cotton Anarkali Kurta",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&q=80&w=600",
    description: "Elegant ethnic Anarkali dress.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 1299, stock: 15, rating: 4.4, isAssured: true }]
  },
  {
    id: "dress-3",
    name: "Tokyo Talkies Polka Dot Dress",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600",
    description: "Retro polka dot pattern midi dress.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 999, stock: 25, rating: 4.0, isAssured: true }]
  },
  {
    id: "dress-4",
    name: "H&M Satin Slip Dress",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=600",
    description: "Glossy satin dress for evening wear.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 1999, stock: 10, rating: 4.6, isAssured: true }]
  },
  {
    id: "dress-5",
    name: "Zara Wrap Front Mini Dress",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1539008835158-9942f6e78b22?auto=format&fit=crop&q=80&w=600",
    description: "Trendy wrap style mini dress.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 2999, stock: 5, rating: 4.7, isAssured: true }]
  },
  {
    id: "dress-6",
    name: "Anouk Embroidered Ethnic Dress",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1612459284970-e8f027596582?auto=format&fit=crop&q=80&w=600",
    description: "Detailed embroidery on premium fabric.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 1599, stock: 12, rating: 4.3, isAssured: true }]
  },
  {
    id: "dress-7",
    name: "Sassafras Tiered Maxi Dress",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&q=80&w=600",
    description: "Flowy tiered maxi for vacation.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 1199, stock: 18, rating: 4.1, isAssured: true }]
  },
  {
    id: "dress-8",
    name: "Harpa Belted Bodycon Dress",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1564410267841-915d8e4d71ea?auto=format&fit=crop&q=80&w=600",
    description: "Solid color bodycon dress with belt.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 899, stock: 30, rating: 3.9, isAssured: true }]
  },
  {
    id: "dress-9",
    name: "Aurelia Printed Maxi Dress",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=600",
    description: "Contemporary print on ethnic maxi.",
    sellers: [{ id: "s4", name: "ApparelHub", price: 2299, stock: 8, rating: 4.5, isAssured: true }]
  },
  {
    id: "dress-10",
    name: "Mango Denim Dungaree Dress",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1591360236630-449d0342af7e?auto=format&fit=crop&q=80&w=600",
    description: "Casual denim dungaree style.",
    sellers: [{ id: "s1", name: "FashionTrend", price: 2599, stock: 15, rating: 4.2, isAssured: true }]
  }
];