export type CategoryId = "snacks" | "beverages" | "groceries" | "personal" | "household" | "stationery" | "tech";

export type Product = {
  id: string;
  name: string;
  nameBn: string;
  size: string;
  brand: string;
  price: number;
  mrp?: number;
  stock: number;
  category: CategoryId;
  shelf: string;
  badge?: string;
  image: string;
  group: "shop" | "urgent" | "popular";
};

export const categories: { id: CategoryId; name: string; short: string; bn: string; count: number }[] = [
  { id: "snacks", name: "Snacks & Instant Meals", short: "Snacks & Drinks", bn: "স্ন্যাকস ও খাবার", count: 84 },
  { id: "beverages", name: "Beverages & Cold Brews", short: "Beverages", bn: "পানীয়", count: 48 },
  { id: "groceries", name: "Daily Groceries & Staples", short: "Groceries", bn: "নিত্যপ্রয়োজনীয় মুদি", count: 65 },
  { id: "personal", name: "Personal Care & Hygiene", short: "Personal Care", bn: "ব্যক্তিগত যত্ন", count: 41 },
  { id: "household", name: "Household Essentials", short: "Household", bn: "গৃহস্থালি সামগ্রী", count: 36 },
  { id: "stationery", name: "Stationery & SUST Study", short: "Stationery", bn: "খাতা ও পড়াশোনা", count: 24 },
  { id: "tech", name: "Phone Cables & Tech Gear", short: "Accessories", bn: "ফোন এক্সেসরিজ", count: 19 },
];

export const images = {
  "avatar": "https://lh3.googleusercontent.com/aida-public/AB6AXuAkL30HX2GfvlCZfA3xSkSM88mo3I3JR3ms4f2Koqv3gOhomAyJcXZJyu_jM6WYv3gfePLYZFIRVGqTUKJIKd7Tuzkqyzy5w8TzaxI-I04XanXk6sTBhS15oEY5ul8LIOj2J9oSVQpqXVZCS-6p2a0AkSuf7tqM6CNQ5ERprsBqMcuQH_9Wm3BIxD7lEH7T2JukEJ4sr9iS6U5yESuWgKAtea7N8e2DR0m3whpK0fU",
  "hero": "https://lh3.googleusercontent.com/aida-public/AB6AXuBh665xmdhuyGUYoZyUFIlmhSNOtH8odPthrfwcVyoap6a24nkw2oCcZT38Aq5CD7Vkieh7klLqeiPZXTDo4mvjyU_9xTlaIZdiTUQLXtObyZqvUcv0tAcuuaW_KDJkpEc7rXogs78omI8h4uR4XuFaZCiebXNtUsdbNRPvsGq2Nx8EaXcVvLDhNWB9B-oNc2Z0J_T5IxKkZ8L6L_AcfldkNLIOOdEkj2t_TUHYbOA",
  "associate": "https://lh3.googleusercontent.com/aida-public/AB6AXuAkL30HX2GfvlCZfA3xSkSM88mo3I3JR3ms4f2Koqv3gOhomAyJcXZJyu_jM6WYv3gfePLYZFIRVGqTUKJIKd7Tuzkqyzy5w8TzaxI-I04XanXk6sTBhS15oEY5ul8LIOj2J9oSVQpqXVZCS-6p2a0AkSuf7tqM6CNQ5ERprsBqMcuQH_9Wm3BIxD7lEH7T2JukEJ4sr9iS6U5yESuWgKAtea7N8e2DR0m3whpK0fU"
};

export const products: Product[] = [
  {
    "id": "maggi-curry",
    "name": "Maggi 2-Minute Curry Noodles",
    "nameBn": "ম্যাগি নুডুলস",
    "size": "Family Pack of 8",
    "brand": "Nestlé Bangladesh",
    "price": 160,
    "mrp": 175,
    "stock": 14,
    "category": "snacks",
    "shelf": "Shelf A1",
    "badge": "SAVE ৳ 15",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBpxrMPxYLdzT0XuPu_Ygs7oY8e3Nv1LNO7h9LF9FAZBKX-rWldIbL46j_JPJQjRVJ-7cvownBRq-vwbzUA8TXlHdWWtPFHftACbPnamlIu-E0de9DxND1DB2Fpytk3OL0d8kojNMDmq3J9Mm6oWyWeVQg9r2hzclKaF0ojvZMoLBs7zkTBTZZNzjWkrubX8AHfbikHXAM5XUC77L1wrUiHX36Y1get7uRHWbnPt-s",
    "group": "shop"
  },
  {
    "id": "frooto",
    "name": "Pran Frooto Mango Juice",
    "nameBn": "ফ্রুটো ম্যাঙ্গো জুস",
    "size": "1 Litre Bottle",
    "brand": "PRAN Foods",
    "price": 110,
    "stock": 22,
    "category": "beverages",
    "shelf": "Chiller #2",
    "badge": "Cold Chilled",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDH3O1gfABFiRot0MeF_SXjC1XPquDQH9A7UTOjO-MoSlj4pY34fF1TvspMIVwoDBDjHEQSBD3tJddNRmlbfafBg3DAZIViSBEocxu_cocqJbo4oqMzAgVv3sCvcgf_7huzP-FfUatZiNtyGyypQZQXAKJfxHBst8mm_QPtfMSSvt6oE9fCNDrF6BDGrvxauvg1DbfRPft8aafF6Hr1TGS5tE_NJLxNTqFAzgm8toQ",
    "group": "shop"
  },
  {
    "id": "ring-chips",
    "name": "Bombay Sweets Ring Chips",
    "nameBn": "রিং চিপস",
    "size": "Pack of 3 Sachets",
    "brand": "Bombay Sweets",
    "price": 60,
    "mrp": 65,
    "stock": 18,
    "category": "snacks",
    "shelf": "Shelf B4",
    "badge": "Midnight Snack",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBMJS8W7_ifyroKD2YFMTRJIHGmE13kaY_iygOCQZTnu4FWEL88E2-eixpT3EJ6my82sEhlhU-ITSIkE0xb39N_Q-SjeUWtN7fRFpyGP0seYHD96I7HJHj6I3vPwSgGOAr4-T9xZsYbxO2wDHAVlM8oz4ALBYl1SujNhQB5AvpRbRbV7E_afRkHEEc7ZEtPiNqaMqaZ9Cy_aIGWeURvspElnmBXOdJ6dEHYbfDl_N0",
    "group": "shop"
  },
  {
    "id": "knorr-soup",
    "name": "Knorr Classic Corn Soup",
    "nameBn": "চিকেন কর্ন স্যুপ",
    "size": "Pack of 2",
    "brand": "Unilever Bangladesh",
    "price": 90,
    "mrp": 96,
    "stock": 9,
    "category": "snacks",
    "shelf": "Shelf A3",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBXsBZg_vBdqN20o1vWMs_TnyjrzEgzWRWh_CJaXpyVsoqJXUgxCW_SeOu7u8tR6SMk13hnSRQocg-B1bPlokgwJ0AGPCuZQJPLR6iThr2MIC3dXjriWljuBIgmMJbXtYA748lOwj0-uCHsKkAHg7QwxS3rufbFnEsjAYfJ-cNB6o8qHdeethTsh32JeMo0aM9EprvID58hbK5HJTOOxpOLytluq_YKhDYEdSVPx6I",
    "group": "shop"
  },
  {
    "id": "radhuni-oil",
    "name": "Radhuni Pure Mustard Oil",
    "nameBn": "খাঁটি সরিষার তেল",
    "size": "500ml Bottle",
    "brand": "Square Consumer",
    "price": 185,
    "stock": 16,
    "category": "groceries",
    "shelf": "Shelf C1",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAeVcON54l1GmQtzKu_5mw5pRbv8aGxMeu5SFdBQeVEuG912Pdo3yx3p7DMZrNJwMysC7yyhMkgd_AgQESB0SuhcrHnNXuGyt45fTY9VIrZi-xpK14y8gO8nj-gq0qcCluTe3vxRAQk19NX60ZwD0rePRZe-vQAhF1V_lTSkyXm1BwXYe3DLSTkgqC4wgyJbC6n6tlpstcRjUe-IeTSx3B975NApliiLdhRU95Zlps",
    "group": "shop"
  },
  {
    "id": "soyabean-oil",
    "name": "Fresh Fortified Soyabean Oil",
    "nameBn": "সয়াবিন তেল",
    "size": "1 Litre Bottle",
    "brand": "Meghna Group",
    "price": 195,
    "stock": 30,
    "category": "groceries",
    "shelf": "Shelf C2",
    "badge": "Daily Essential",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBLNn_YbObj16GxCR-ZSVNjOq0fyNeqM7xUAerCtGgFUCS3hSgGAmoeO2oFIbFwvK1WZtnWTJRSMW_6TNv0FqYJ4vnPOeWexnsyGiAUjJUEFFPwR9ttoCdVzh7yeYPgP3D27pNWUw1pgldkFKyGcYNZOQn6cv_Yk6HcKDma4E31VbUmEB9aZVZ8c24uQcUmYeyzPFbH_FpPLs5V5E52JoH5-myxOzqa8D95qjZo3y4",
    "group": "shop"
  },
  {
    "id": "dettol",
    "name": "Dettol Original Handwash",
    "nameBn": "ডেটোল হ্যান্ডওয়াশ",
    "size": "170ml Eco Refill",
    "brand": "Reckitt Benckiser",
    "price": 75,
    "mrp": 85,
    "stock": 11,
    "category": "personal",
    "shelf": "Shelf D1",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAa-63ku4rWPNsl6hi6F4wqVvCwZZ7si3h68THNNHf1Lf1E4OtZ-Jsgt8ivlKjiDlKjzN1Msok1QjbffLlebghEPt0jaOhF0Ou8i9D1oWYhoxAk5a25gNBOkTTTqNjtdyN4Ez4zjBcU0Ch-STTndy-AGvxO5JmEnSrkwywTxtASAesZqfd9JIQH1V5HABjuUXz4U9d66xVnOLCNY5vw8_L-FlLfTTq6YXyu7L8AlZE",
    "group": "shop"
  },
  {
    "id": "closeup",
    "name": "Close Up Red Hot Gel",
    "nameBn": "ক্লোজআপ টুথপেস্ট",
    "size": "140g Tube",
    "brand": "Unilever BD",
    "price": 155,
    "mrp": 165,
    "stock": 19,
    "category": "personal",
    "shelf": "Shelf D3",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCiItZ_d5IZkeDiKQ9eW50_j7DUGGZ4Y4LghfNeUUz5hIa0dHeHSHHL_2k5dm_FFOhsAPdAqWfJu4xlwkpVkjQ7wBAM8ZCM56Znb-x_SgFc3WNtaGyy_CPjogqiGZT3ENFV32iDy4RmhLDurj7oWpSvaHNg3kJcCoAQsEBIySY0eksY9C6MAHXq_TZYCJly1Ec7B6O8ETJZEAI-QimWopuPnGFQ9IOFeDYmDbJ-cPw",
    "group": "shop"
  },
  {
    "id": "chinigura",
    "name": "Chashi Aromatic Chinigura",
    "nameBn": "চাষী পোলাও চাল",
    "size": "1kg Poly Pack",
    "brand": "Square Foods",
    "price": 160,
    "stock": 15,
    "category": "groceries",
    "shelf": "Shelf C4",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCxB7hzmXRKOT30iXLccMY6FRddFS2vYf6gc_4VG35XIN5IP8gQCXabqriJfj5zbSumq3Yk8H8MlzZJyh14FNd0x-bi20RUNlPIGng-uO3ryGVW3aJzqZwMI99w1otNzhTj2l940_c98VDuQVDQcYn8nS47aHwuhi7zlpVsrCLT7sMZSpm_1cWzCgelVnFixguDjHbetlEvaNYggM9A_Qw4pm6MECzro_zk5qP6Jqg",
    "group": "shop"
  },
  {
    "id": "nescafe-3in1",
    "name": "Nescafé 3-in-1 Creamy Coffee",
    "nameBn": "নেসক্যাফে কফি",
    "size": "Box of 20 Sachets",
    "brand": "Nestlé BD",
    "price": 380,
    "mrp": 400,
    "stock": 28,
    "category": "beverages",
    "shelf": "Shelf A4",
    "badge": "SUST Exam Fuel",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDKEAiy5FGpFewS2EV4s0HqwairodhY1H07w66RgMzgA2rPEC3ntZO6FqBGo1JqjlN483fdAI6TPNHicTfEa7Jw2yfVVAFPfa8Lkc-bYVmoQIV3ir7WJjyYYz6D2NfcWq09PMigX6wjlReAtT47TM4gnUnW-ZAEwtXZFe-FQJVgpneC6ut95blRPRsXiOJJ4rVijGHlA_IsnyUiCIDDMKeXq8gWjjcNk7zlXSdGzZw",
    "group": "shop"
  },
  {
    "id": "allstar-pens",
    "name": "Matador All-Star Pens",
    "nameBn": "ম্যাটাডোর অল স্টার কলম",
    "size": "Pack of 10",
    "brand": "Matador Stationery",
    "price": 70,
    "stock": 45,
    "category": "stationery",
    "shelf": "Shelf E1",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBncC6blSz0jt3KYbFNufZ_BT0D9U9OoVsd7xcPO0XTnsI6Bi5vYGurALVkD3Opps_cpbkkP0mvglECOJMEn787XwoEAsgOnn_dHfqVgAjFqv74jW6Fbz5HAOOB1eDcn95U-NDrHwIOfZAgEsMl_7ETuKEC6fAyjMdxNFyNEryUeROzVrAp_SkzuwwlAOLez2OcCaJ9lPrR66WIA_XjIGEYSFB7zJUDN1nX1wqsuC4",
    "group": "shop"
  },
  {
    "id": "havit-charger",
    "name": "Havit Dual-Port 2.4A Charger",
    "nameBn": "ফাস্ট চার্জার অ্যাডাপ্টার",
    "size": "Auto-ID",
    "brand": "Havit Accessories",
    "price": 350,
    "mrp": 420,
    "stock": 3,
    "category": "tech",
    "shelf": "Shelf F2",
    "badge": "Only 3 Left",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCPp0y8SOPVskTAeHKajtQ_pTZXe6ZMLDTqP47TKCzdlAfMTxVc6h8v4NananQKuGT22fydkfUvpjOcp5D7Bv2yIW3eibJxw2eCaS3_O3HcEpm_znaoqEfPtneWPh1HttpIgXMjTyG69H5OVOt-hDIWxRuqtao08kEsg2C1ZLoFlPj44KO3vQiBiiPvT7R-I5cRjVK7BB98t_DaSmqLVsgsy_h9gLBJN1yVYlGjNUE",
    "group": "shop"
  },
  {
    "id": "indomie",
    "name": "Indomie Mi Goreng Fried Noodles",
    "nameBn": "ইন্দোমি স্পেশাল ফ্রাইড নুডুলস",
    "size": "85g",
    "brand": "Indomie",
    "price": 45,
    "stock": 40,
    "category": "snacks",
    "shelf": "Aisle 1 • Shelf A",
    "badge": "Hostel Late-Night Pick",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDybmomYyhVSFoW2Iu43qoIoQ-XzCSAcdfG4vXZKlBx8BWdZK0GhKFOA1LJt6hYHIK8KRxqbivCHiaPD_vwnqOolGqmcOcDwcqIU8CeUecyEQOadmUZwoJ6N_9sBzv-tkzCmH-i1xMxSzrJaaBkQcfs--lOVCpt1FybbiBQj3RLlyYMEzyBXlHj-XrnagHA9Z1yTd0f9NhzUrAy4hJ7gFzV4873Y_Q9iRRS9sBV4eE",
    "group": "urgent"
  },
  {
    "id": "water",
    "name": "Drinking Mineral Water (Chilled 1L)",
    "nameBn": "কিনলে / মাম মিনারেল ওয়াটার (১ লি.)",
    "size": "1 Litre",
    "brand": "Mum",
    "price": 25,
    "stock": 60,
    "category": "beverages",
    "shelf": "Chiller #1",
    "badge": "Chilled Cold",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBPXqtq-F7-kpvBH6ZTsBVRsR4sx-zXXr27_LHp_rSF1qU0kPufdeDYNibiiWTFOolqNEqDUOg4q9zlmWgwRVtySZJwwr4Mb8PnHEXbLR0NAfu0k5SforgVU4a_jLUk6Qj7mX7OjD1wTAc8sojDARhgu6sFpQSA_Y6Wb3J96rkpXfyN-B-iTUxVqmegC6WO7wFnKWtyN8WGCDVOR8cEXZqv2yeYmkUPg6LIQntMPvM",
    "group": "urgent"
  },
  {
    "id": "notebook",
    "name": "A4 Student Notebook & Gel Pen Duo",
    "nameBn": "স্পাইরাল খাতা ও জেল কলম সেট",
    "size": "Khata + Pen",
    "brand": "Matador",
    "price": 75,
    "stock": 30,
    "category": "stationery",
    "shelf": "Aisle 2 • Shelf B",
    "badge": "Urgent Study Gear",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBTtwrt7SLXaVvUx_Ls6iyt0UcnkRB0h4-aFZYCxs6PO0jRTOSaUd14PV_GO2MLbAF7MOD-T1ANTu2qXqVV8-tjxKVY6Ac2Y-wSrvaUHzsAzIaLGA9lg-pKEDPnGFWrFisjnFX6gn_RtMGmlshFqmjFlxqaE9-iqTM3cYlr-ymW6L0r_2BUPrIK7G-V2YxVlaTrIh7tv5QV_oaFngB_lquYhryJWtnZuvafFqCoqoI",
    "group": "urgent"
  },
  {
    "id": "potata",
    "name": "Pran Potata Spicy Biscuits",
    "nameBn": "প্রাণ পটাটা স্পাইসি বিস্কুট",
    "size": "100g",
    "brand": "PRAN",
    "price": 45,
    "stock": 20,
    "category": "snacks",
    "shelf": "Aisle 1",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuB8MEd3UXde3a_2vzRbpajCrlbX977EI-zxpeTOX-ynAkYbzmK84OY4xMBpjwgG8IoHYDTagr2x12ZEXWpHkj7SRtJ2WAt7AxMN4vdyswgQvyu_Tuw5grVTnoH0idkDPIKp6y1yKln7jWOc7Ibez27KLJIjoSxPIxt-CSHURjcMqNFLNSWbU4dqtFtUh9baHBkzcJX7HcOD9FBBbTLINDX0kBITkVA1OL-BUBbufoU",
    "group": "popular"
  },
  {
    "id": "maggi-masala",
    "name": "Maggi 2-Minute Masala Noodles",
    "nameBn": "ম্যাগি ২-মিনিট মসলা নুডুলস",
    "size": "Pack of 8",
    "brand": "Nestlé",
    "price": 160,
    "stock": 20,
    "category": "snacks",
    "shelf": "Aisle 1",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCCX2aDrGhM4JN814rBK_XnWx7tUfeLdrDxpHkEAjCMsIjW1-6cyr0V3gN8-JMK24t6ayK2Hjp6itgCh3KIoemngMBSdpCGQ-TqtBNWWrcA9o-aZhTXKhmLXPTzwCe98nCNu2e43Z59G5RNvx5DycWmVJHorTvWxyUc31qNZuibhRJnRisQTgLPnu6M1o-QvqLWft-g0KVxMAqT2z-CqZWKyG0M9m-usXbvRbu6MgM",
    "group": "popular"
  },
  {
    "id": "dano",
    "name": "Dano Daily Delight Milk",
    "nameBn": "ডানো ডেইলি ডিলাইট গুঁড়ো দুধ",
    "size": "500g",
    "brand": "Arla",
    "price": 390,
    "stock": 20,
    "category": "groceries",
    "shelf": "Aisle 3",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuB4VN2Bfbi6l5l7qoy5w9TdheLy88ZntgXqBwRc8lGcRsgMhDZ9RAvqhww7FNwpR2ujRlnayrWLtdil3rxtjWyRSkcui_tZJFSMiRy9-P3KNigG7FfmaEhItr3khZTHakqBtWtBFcQ_4paeycmGlxYpGlc53dWM6DxjZanbb_4NzRKZDT2ZmlvYlcTZsopZo_fqi1Uk7_37bpB3tRhDan2syblnaq8kQtqSnDtN4m0",
    "group": "popular"
  },
  {
    "id": "aci-rice",
    "name": "ACI Pure Miniket Rice",
    "nameBn": "এসিআই পিওর মিনিকেট চাল",
    "size": "5kg",
    "brand": "ACI",
    "price": 385,
    "stock": 20,
    "category": "groceries",
    "shelf": "Aisle 3",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuChO5ExFVnX47bgXU2vjeTcm9im59quYjKm1a0qN5Ht0HxN1kFz7V_GZbBYWwm9sXl4a6vZfr7_t2z76rCLmOysULp8bHhXjrhjqhtTH5RO24jMhgCbeoxqwhwX2W7P31rNIwM-HiJCNC0aoyHojy_TDpLL9S4ojw8bfHKrLM1P2Rb17STw9U8_wGObTnijbeqC2lkrBvI8q2PNW4p836MKnfLWns1-7gVpL0IKZsw",
    "group": "popular"
  },
  {
    "id": "nescafe-classic",
    "name": "Nescafe Classic Instant Coffee",
    "nameBn": "নেসক্যাফে ক্লাসিক কফি",
    "size": "50g Glass Jar",
    "brand": "Nestlé",
    "price": 310,
    "stock": 20,
    "category": "beverages",
    "shelf": "Aisle 2",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDgCGYk3ylKCBNk-QQakPi7CF3e6Ps80Jl7kHajcUQOzGahk3p0Hnva0F7-8tCvvvRJAoQUrCs7d4ZdotvBU5Y-twaQdZjGLG6kA9gvRAKnS6u7MilngD73ONIaMUX_-Mrxk2760EmUCQue5e6E6jywK_xFJ0exyCPH5yH5CIJ0ISpBNfA3-5lk4F-BdL6HCUW3MM7YmxYv8oXsGXbWNHVGORFfVOYO54zwSGwOlF8",
    "group": "popular"
  },
  {
    "id": "savlon",
    "name": "Savlon Antiseptic Liquid",
    "nameBn": "স্যাভলন এন্টিসেপটিক লিকুইড",
    "size": "100ml",
    "brand": "ACI",
    "price": 75,
    "stock": 20,
    "category": "personal",
    "shelf": "Aisle 4",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDk7TxrFZLKlWCnoy6WFQ1JLdekzVtnku0QVnRce0oFO5fb25QVT7P0FeZtHnmLBvCgTBNwo-JUBGbIXGlXSrPZ8OV2pXdEwKGcp8BeX-cg5J_bLqSguvL2_0F37NYW8xYLHg2Il2cxXjV6dWzwfuauIK9MWgys8npSt5GmKrP3dkg8XAbiRUOV4FTIFXg1F1muBaSmSwTO0chW7CFUqGlWyjgX6YpggVy4zPMd_cs",
    "group": "popular"
  },
  {
    "id": "orbit-pens",
    "name": "Matador Orbit Gel Pen Box",
    "nameBn": "ম্যাটাডোর জেল পেন বক্স",
    "size": "Box of 10",
    "brand": "Matador",
    "price": 120,
    "stock": 20,
    "category": "stationery",
    "shelf": "Aisle 5",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuA4PaQXKk6eDHrMglvNGj1E1MK7wC_cBjAO9QnwvuFi7kphrqEDgBFTeDW-tCi7DSQGTbSBC9BA8qTNGl152Fz0t4NtzQblxM6Iyx2i0pmA9msJM04ClL_AK2cKjvW2j6GMKKkHaYxxtWfoKzjz3b3hypCz81CVqIKrMaNjpqCB4OtnvZ2j69A_uJNB1G321C5mIUAt6sDhE-dasLpSa4u4SlntduQw_QrpCJSdI88",
    "group": "popular"
  },
  {
    "id": "baseus-cable",
    "name": "Baseus 20W Type-C Cable",
    "nameBn": "বেসিউস ফাস্ট চার্জিং ক্যাবল",
    "size": "1-Meter Braided",
    "brand": "Baseus",
    "price": 320,
    "stock": 20,
    "category": "tech",
    "shelf": "Aisle 6",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCC-crwilecVFzY_YvHMYmOfZpqJMT1js2WOknO8QKRUz8Lfq14IFP3ZEwRSwqggh7WimdqrdYCODHP2khUxjzlp5BgImm8_p54SVW_TS-ZZCIiLqXkxI0Usm5tQEX1PjtSmiHrfHeKX9PNqiZc5_v0xMwBwXlpLZYvOH1eCSsq_oR6mY52GEOcD90hhBN_DrydQkpWveGTROB0DQioN8w9wL_vtKp2Ltaukbo5zv8",
    "group": "popular"
  }
];

export const WHATSAPP_NUMBER = "8801700000000";
export const whatsappLink = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
export const taka = (n: number) => `৳ ${n.toLocaleString("en-IN")}`;
