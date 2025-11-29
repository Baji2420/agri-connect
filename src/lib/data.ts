import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder => {
  return PlaceHolderImages.find(img => img.id === id) || PlaceHolderImages[0];
}

export const products = [
  {
    id: "prod_1",
    name: "Wildflower Honey",
    description: "100% pure, raw honey from local wildflowers. A sweet taste of nature.",
    price: 12.50,
    inventory: 50,
    farmer: {
      name: "Beekeeper's Gold",
      location: "Sunny Valley, CA"
    },
    rating: 4.8,
    reviews: 72,
    image: getImage("prod_1")
  },
  {
    id: "prod_2",
    name: "Organic Strawberry Jam",
    description: "Homemade jam made from sun-ripened organic strawberries. Perfect on toast.",
    price: 8.00,
    inventory: 80,
    farmer: {
      name: "Green Acres Farm",
      location: "Plainsfield, OR"
    },
    rating: 4.9,
    reviews: 120,
    image: getImage("prod_2")
  },
  {
    id: "prod_3",
    name: "Handwoven Seagrass Basket",
    description: "A beautiful and sturdy basket, handwoven by local artisans. Ideal for storage or decor.",
    price: 25.00,
    inventory: 20,
    farmer: {
      name: "Coastal Weavers",
      location: "Portside, ME"
    },
    rating: 4.7,
    reviews: 45,
    image: getImage("prod_3")
  },
  {
    id: "prod_4",
    name: "Aged Farmstead Cheddar",
    description: "Sharp, crumbly cheddar aged for 12 months. Made with milk from grass-fed cows.",
    price: 18.00,
    inventory: 35,
    farmer: {
      name: "Dairy Dell",
      location: "Cloverfield, WI"
    },
    rating: 4.9,
    reviews: 98,
    image: getImage("prod_4")
  },
  {
    id: "prod_5",
    name: "Extra Virgin Olive Oil",
    description: "Cold-pressed from a blend of Tuscan olives. Robust and peppery flavor.",
    price: 22.00,
    inventory: 60,
    farmer: {
      name: "The Olive Grove",
      location: "Napa, CA"
    },
    rating: 4.8,
    reviews: 64,
    image: getImage("prod_5")
  },
  {
    id: "prod_6",
    name: "Sun-Dried Mango Slices",
    description: "Sweet and chewy dried mango with no added sugar. A healthy tropical snack.",
    price: 9.50,
    inventory: 100,
    farmer: {
      name: "Tropical Harvest",
      location: "Oasis, FL"
    },
    rating: 4.6,
    reviews: 88,
    image: getImage("prod_6")
  },
  {
    id: "prod_7",
    name: "Artisanal Coffee Beans",
    description: "Single-origin Arabica beans, medium roast. Notes of chocolate and citrus.",
    price: 16.00,
    inventory: 40,
    farmer: {
      name: "Mountain Top Roasters",
      location: "Andes, CO"
    },
    rating: 4.9,
    reviews: 150,
    image: getImage("prod_7")
  },
  {
    id: "prod_8",
    name: "Lavender & Oat Soap",
    description: "Handmade soap with calming lavender and soothing oatmeal. Gentle on the skin.",
    price: 7.00,
    inventory: 120,
    farmer: {
      name: "The Herbalist's Garden",
      location: "Willow Creek, WA"
    },
    rating: 4.8,
    reviews: 55,
    image: getImage("prod_8")
  },
];

export const orders = [
    {
        id: "ORD-001",
        customer: "Alice Johnson",
        date: "2024-07-20",
        total: 25.00,
        status: "Shipped",
        items: [
            {...products[1], quantity: 1},
            {...products[0], quantity: 1},
        ]
    },
    {
        id: "ORD-002",
        customer: "Bob Williams",
        date: "2024-07-19",
        total: 25.00,
        status: "Processing",
        items: [
            {...products[2], quantity: 1},
        ]
    },
    {
        id: "ORD-003",
        customer: "Charlie Brown",
        date: "2024-07-18",
        total: 36.00,
        status: "Delivered",
        items: [
            {...products[3], quantity: 2},
        ]
    },
     {
        id: "ORD-004",
        customer: "Diana Prince",
        date: "2024-07-17",
        total: 31.50,
        status: "Delivered",
        items: [
            {...products[5], quantity: 1},
            {...products[6], quantity: 1},
        ]
    },
];

export const users = [
    {
        id: "USR-001",
        name: "Alice Johnson",
        email: "alice@example.com",
        role: "Buyer",
        joinDate: "2024-01-15",
    },
    {
        id: "USR-002",
        name: "Green Acres Farm",
        email: "contact@greenacres.com",
        role: "Farmer",
        joinDate: "2024-02-10",
    },
    {
        id: "USR-003",
        name: "Admin User",
        email: "admin@agriconnect.com",
        role: "Admin",
        joinDate: "2024-01-01",
    },
    {
        id: "USR-004",
        name: "Beekeeper's Gold",
        email: "sales@beekeepersgold.com",
        role: "Farmer",
        joinDate: "2024-03-05",
    },
    {
        id: "USR-005",
        name: "Bob Williams",
        email: "bob@example.com",
        role: "Buyer",
        joinDate: "2024-04-22",
    },
];

export const transactions = [
    {
        id: "TRN-001",
        orderId: "ORD-001",
        date: "2024-07-20",
        amount: 25.00,
        paymentMethod: "Stripe",
        status: "Success",
    },
    {
        id: "TRN-002",
        orderId: "ORD-002",
        date: "2024-07-19",
        amount: 25.00,
        paymentMethod: "Stripe",
        status: "Success",
    },
    {
        id: "TRN-003",
        orderId: "ORD-003",
        date: "2024-07-18",
        amount: 36.00,
        paymentMethod: "PayU",
        status: "Success",
    },
    {
        id: "TRN-004",
        orderId: "ORD-004",
        date: "2024-07-17",
        amount: 31.50,
        paymentMethod: "Stripe",
        status: "Success",
    },
];

export type Product = typeof products[0];
export type Order = typeof orders[0];
export type User = typeof users[0];
export type Transaction = typeof transactions[0];
