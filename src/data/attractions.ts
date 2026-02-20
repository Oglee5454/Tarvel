export type BudgetLevel = "low" | "medium" | "high" | "very-high";
export type Season = "hot" | "rainy" | "cool";

export interface Accommodation {
  name: string;
  type: string;
  priceRange: string;
  budgetLevel: BudgetLevel;
}

export interface Attraction {
  id: string;
  name: string;
  province: string;
  description: string;
  detailedDescription: string;
  bestTime: string;
  bestMonths: string;
  bestPeriod: string;
  seasons: Season[];
  budgetLevel: BudgetLevel;
  budgetEstimate: string;
  popularity: number;
  imageUrl: string;
  accommodations: Accommodation[];
  highlights: string[];
  tips: string[];
}

export const provinces = [
  "เชียงใหม่", "เชียงราย", "ลำปาง", "ลำพูน", "แม่ฮ่องสอน",
  "น่าน", "พะเยา", "แพร่", "อุตรดิตถ์", "ตาก",
  "สุโขทัย", "พิษณุโลก", "เพชรบูรณ์", "พิจิตร", "กำแพงเพชร",
  "นครสวรรค์", "อุทัยธานี"
];

export const budgetLabels: Record<BudgetLevel, string> = {
  "low": "ประหยัด (ต่ำกว่า 1,500 บาท/วัน)",
  "medium": "ปานกลาง (1,500-3,000 บาท/วัน)",
  "high": "สูง (3,000-6,000 บาท/วัน)",
  "very-high": "สูงมาก (6,000+ บาท/วัน)",
};

export const seasonLabels: Record<Season, string> = {
  "hot": "ฤดูร้อน (มี.ค.-พ.ค.)",
  "rainy": "ฤดูฝน (มิ.ย.-ต.ค.)",
  "cool": "ฤดูหนาว (พ.ย.-ก.พ.)",
};

export const attractions: Attraction[] = [
  // เชียงใหม่
  {
    id: "doi-inthanon",
    name: "ดอยอินทนนท์",
    province: "เชียงใหม่",
    description: "ยอดดอยสูงที่สุดในประเทศไทย สูง 2,565 เมตร มีเส้นทางศึกษาธรรมชาติ น้ำตก และพระมหาธาตุนภเมทนีดล-นภพลภูมิสิริ",
    detailedDescription: "อุทยานแห่งชาติดอยอินทนนท์ เป็นจุดสูงสุดของประเทศไทย ตั้งอยู่ในอำเภอจอมทอง จังหวัดเชียงใหม่ มีความสูง 2,565 เมตรจากระดับน้ำทะเล สภาพอากาศเย็นสบายตลอดทั้งปี มีเส้นทางศึกษาธรรมชาติที่สวยงาม เช่น เส้นทางกิ่วแม่ปาน ที่สามารถชมป่าดิบเขา มอส เฟิร์น และพืชพรรณหายาก น้ำตกวชิรธาร น้ำตกแม่กลาง และน้ำตกสิริภูมิ เป็นน้ำตกที่สวยงามมาก พระมหาธาตุนภเมทนีดลและนภพลภูมิสิริ เป็นเจดีย์คู่บนยอดดอยที่สร้างเพื่อเฉลิมพระเกียรติ",
    bestTime: "ควรไปช่วงเช้ามืดเพื่อชมพระอาทิตย์ขึ้นและทะเลหมอก",
    bestMonths: "พฤศจิกายน - กุมภาพันธ์",
    bestPeriod: "เช้ามืด 05:00-06:00 น.",
    seasons: ["cool"],
    budgetLevel: "medium",
    budgetEstimate: "1,500-3,000 บาท/วัน (ค่าเข้าอุทยาน 300 บาท + ที่พัก + อาหาร)",
    popularity: 98,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Naphamethinidon%2C_Naphaphonphumisiri_near_summit_of_Doi_Inthanon.jpg/800px-Naphamethinidon%2C_Naphaphonphumisiri_near_summit_of_Doi_Inthanon.jpg",
    accommodations: [
      { name: "ที่พักอุทยานแห่งชาติ", type: "เต็นท์/บ้านพัก", priceRange: "300-2,000 บาท/คืน", budgetLevel: "low" },
      { name: "Doi Inthanon Royal Project", type: "รีสอร์ท", priceRange: "2,000-4,000 บาท/คืน", budgetLevel: "medium" },
      { name: "Chomtong Luxury Resort", type: "รีสอร์ทหรู", priceRange: "5,000-10,000 บาท/คืน", budgetLevel: "very-high" },
    ],
    highlights: ["จุดสูงสุดของประเทศไทย", "ทะเลหมอกยามเช้า", "เส้นทางกิ่วแม่ปาน", "น้ำตกวชิรธาร"],
    tips: ["นำเสื้อกันหนาวไปด้วย อุณหภูมิบนยอดดอยต่ำกว่า 0°C ได้ในฤดูหนาว", "จองที่พักล่วงหน้าในช่วงเทศกาล"],
  },
  {
    id: "doi-suthep",
    name: "ดอยสุเทพ",
    province: "เชียงใหม่",
    description: "ดอยสุเทพ-ปุย ที่ประดิษฐานวัดพระธาตุดอยสุเทพ จุดชมวิวเมืองเชียงใหม่ และเส้นทางเดินป่าศึกษาธรรมชาติ",
    detailedDescription: "อุทยานแห่งชาติดอยสุเทพ-ปุย ครอบคลุมพื้นที่ป่าดิบเขาที่อุดมสมบูรณ์ วัดพระธาตุดอยสุเทพเป็นวัดสำคัญคู่เมืองเชียงใหม่ สร้างเมื่อ พ.ศ. 1926 มีบันไดนาค 306 ขั้น สามารถชมวิวเมืองเชียงใหม่ได้รอบทิศทาง มีเส้นทางเดินป่าสู่น้ำตกมณฑาธาร หมู่บ้านชาวเขาดอยปุย และสวนสมเด็จพระนางเจ้าสิริกิติ์ที่ปลูกดอกไม้เมืองหนาวหลากชนิด",
    bestTime: "ช่วงเย็นเพื่อชมพระอาทิตย์ตก",
    bestMonths: "พฤศจิกายน - กุมภาพันธ์",
    bestPeriod: "เย็น 16:00-18:30 น.",
    seasons: ["cool", "hot"],
    budgetLevel: "low",
    budgetEstimate: "500-1,500 บาท/วัน",
    popularity: 95,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Wat_Phra_That_Doi_Suthep_-_Chiang_Mai.jpg/800px-Wat_Phra_That_Doi_Suthep_-_Chiang_Mai.jpg",
    accommodations: [
      { name: "โฮสเทลในเมืองเชียงใหม่", type: "โฮสเทล", priceRange: "200-500 บาท/คืน", budgetLevel: "low" },
      { name: "โรงแรมในเมือง", type: "โรงแรม", priceRange: "1,000-3,000 บาท/คืน", budgetLevel: "medium" },
    ],
    highlights: ["วัดพระธาตุดอยสุเทพ", "จุดชมวิวเมืองเชียงใหม่", "น้ำตกมณฑาธาร"],
    tips: ["ใส่รองเท้าที่เดินสบาย บันได 306 ขั้น", "หลีกเลี่ยงช่วงหมอกควันเดือน มี.ค.-เม.ย."],
  },
  // เชียงราย
  {
    id: "phu-chi-fa",
    name: "ภูชี้ฟ้า",
    province: "เชียงราย",
    description: "ยอดเขารูปร่างคล้ายนิ้วชี้ฟ้า จุดชมทะเลหมอกที่สวยงามที่สุดแห่งหนึ่งของไทย บนความสูง 1,628 เมตร",
    detailedDescription: "ภูชี้ฟ้า ตั้งอยู่ในเขตอุทยานแห่งชาติดอยผ้าห่มปก อำเภอเทิง จังหวัดเชียงราย เป็นจุดชมทะเลหมอกที่มีชื่อเสียงมากที่สุดแห่งหนึ่ง ยอดเขามีลักษณะเป็นหน้าผาสูงชัน ยื่นออกไปคล้ายนิ้วชี้ขึ้นฟ้า ทะเลหมอกยามเช้าจะปกคลุมหุบเขาสลับกับแสงทองของพระอาทิตย์ขึ้น สร้างภาพที่งดงามเกินบรรยาย เส้นทางเดินเท้าจากจุดจอดรถไปยอดภูระยะทางประมาณ 1 กม.",
    bestTime: "ต้องไปถึงก่อน 05:30 น. เพื่อจับจุดชมทะเลหมอก",
    bestMonths: "พฤศจิกายน - มกราคม",
    bestPeriod: "เช้ามืด 04:30-07:00 น.",
    seasons: ["cool"],
    budgetLevel: "medium",
    budgetEstimate: "2,000-3,500 บาท/วัน",
    popularity: 96,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Phu_Chee_Fah.JPG/800px-Phu_Chee_Fah.JPG",
    accommodations: [
      { name: "โฮมสเตย์หมู่บ้านร่มฟ้าไทย", type: "โฮมสเตย์", priceRange: "300-800 บาท/คืน", budgetLevel: "low" },
      { name: "ภูชี้ฟ้า รีสอร์ท", type: "รีสอร์ท", priceRange: "1,500-3,000 บาท/คืน", budgetLevel: "medium" },
      { name: "Phu Chaisai Mountain Resort", type: "รีสอร์ทหรู", priceRange: "5,000-12,000 บาท/คืน", budgetLevel: "very-high" },
    ],
    highlights: ["ทะเลหมอกยามเช้า", "พระอาทิตย์ขึ้น", "ยอดเขาภูชี้ฟ้า", "ธรรมชาติป่าเขา"],
    tips: ["อากาศหนาวมาก ต้องเตรียมเสื้อกันหนาวหนาๆ", "จองที่พักล่วงหน้าอย่างน้อย 1 เดือน"],
  },
  {
    id: "doi-tung",
    name: "ดอยตุง",
    province: "เชียงราย",
    description: "สวนแม่ฟ้าหลวง พระตำหนักดอยตุง และไร่กาแฟดอยตุง บนยอดดอยสูง 1,389 เมตร",
    detailedDescription: "ดอยตุง ตั้งอยู่ในอำเภอแม่ฟ้าหลวง เป็นที่ตั้งของโครงการพัฒนาดอยตุง สวนแม่ฟ้าหลวงมีดอกไม้เมืองหนาวหลากสีสัน ทั้งทิวลิป ซากุระ และดอกไม้นานาพันธุ์ พระตำหนักดอยตุงเป็นที่ประทับของสมเด็จย่า มีสถาปัตยกรรมผสมผสานล้านนาและสวิส ไร่กาแฟดอยตุงผลิตกาแฟคุณภาพระดับโลก",
    bestTime: "เช้า-บ่าย",
    bestMonths: "พฤศจิกายน - กุมภาพันธ์",
    bestPeriod: "เช้า 08:00-15:00 น.",
    seasons: ["cool"],
    budgetLevel: "medium",
    budgetEstimate: "1,500-3,000 บาท/วัน",
    popularity: 90,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Apr_18%2C55_BE_0068_Wat_Phra_That_Doi_Tung.jpg/800px-Apr_18%2C55_BE_0068_Wat_Phra_That_Doi_Tung.jpg",
    accommodations: [
      { name: "Doi Tung Lodge", type: "ลอดจ์", priceRange: "2,500-5,000 บาท/คืน", budgetLevel: "high" },
      { name: "โฮมสเตย์ท้องถิ่น", type: "โฮมสเตย์", priceRange: "500-1,000 บาท/คืน", budgetLevel: "low" },
    ],
    highlights: ["สวนแม่ฟ้าหลวง", "พระตำหนักดอยตุง", "กาแฟดอยตุง", "จุดชมวิว"],
    tips: ["ซื้อกาแฟดอยตุงเป็นของฝาก", "ช่วงดอกซากุระบานสวยมาก (ม.ค.-ก.พ.)"],
  },
  // แม่ฮ่องสอน
  {
    id: "pai",
    name: "ปาย",
    province: "แม่ฮ่องสอน",
    description: "เมืองเล็กๆ ท่ามกลางหุบเขา มีสะพานประวัติศาสตร์ปาย น้ำพุร้อน หมู่บ้านจีนยูนนาน และวิวทุ่งนาเขียวขจี",
    detailedDescription: "ปาย เป็นอำเภอเล็กๆ ในจังหวัดแม่ฮ่องสอน ที่รายล้อมด้วยภูเขาและธรรมชาติอันงดงาม เป็นที่นิยมของนักท่องเที่ยวทั้งชาวไทยและต่างชาติ มีสะพานประวัติศาสตร์ปายที่สร้างสมัยสงครามโลกครั้งที่ 2 น้ำพุร้อนท่าปาย กองแลน (แกรนด์แคนยอน) จุดชมวิวหยุนไหล หมู่บ้านจีนยูนนาน และร้านกาแฟบรรยากาศดีมากมาย ถนนคนเดินปายยามค่ำคืนคึกคักไปด้วยอาหารท้องถิ่นและของที่ระลึก",
    bestTime: "เช้าชมทะเลหมอก เย็นเดินถนนคนเดิน",
    bestMonths: "พฤศจิกายน - กุมภาพันธ์",
    bestPeriod: "ทั้งวัน",
    seasons: ["cool"],
    budgetLevel: "low",
    budgetEstimate: "800-2,000 บาท/วัน",
    popularity: 94,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/View_of_Pai_3.jpg/800px-View_of_Pai_3.jpg",
    accommodations: [
      { name: "เกสต์เฮาส์ในเมืองปาย", type: "เกสต์เฮาส์", priceRange: "200-600 บาท/คืน", budgetLevel: "low" },
      { name: "Pai Village Boutique", type: "บูทีค", priceRange: "2,000-4,000 บาท/คืน", budgetLevel: "high" },
      { name: "Reverie Siam", type: "รีสอร์ทหรู", priceRange: "5,000-15,000 บาท/คืน", budgetLevel: "very-high" },
    ],
    highlights: ["สะพานประวัติศาสตร์ปาย", "กองแลน (แกรนด์แคนยอน)", "น้ำพุร้อนท่าปาย", "ถนนคนเดิน"],
    tips: ["เช่ามอเตอร์ไซค์เที่ยวสะดวก ประมาณ 150-250 บาท/วัน", "ทางขึ้นจากเชียงใหม่คดเคี้ยว 762 โค้ง"],
  },
  {
    id: "tham-lot",
    name: "ถ้ำลอด",
    province: "แม่ฮ่องสอน",
    description: "ถ้ำหินปูนขนาดใหญ่ที่มีลำน้ำไหลผ่าน มีหินงอกหินย้อยสวยงามตระการตา ล่องแพชมถ้ำ",
    detailedDescription: "ถ้ำลอด ตั้งอยู่ในอำเภอปางมะผ้า เป็นถ้ำหินปูนขนาดใหญ่ที่มีลำน้ำลางไหลผ่าน ภายในถ้ำมี 3 โถง ได้แก่ โถงเสาหลัก โถงตุ๊กตา และโถงผีแมน แต่ละโถงมีหินงอกหินย้อยรูปร่างแปลกตาสวยงาม ไฮไลท์คือการล่องแพไม้ไผ่ในถ้ำ และช่วงเย็นจะมีฝูงนกนางแอ่นนับล้านตัวบินกลับรัง สร้างภาพที่น่าประทับใจ",
    bestTime: "บ่าย-เย็น เพื่อชมฝูงนกนางแอ่น",
    bestMonths: "พฤศจิกายน - เมษายน",
    bestPeriod: "บ่าย 14:00-18:00 น.",
    seasons: ["cool", "hot"],
    budgetLevel: "low",
    budgetEstimate: "800-1,500 บาท/วัน",
    popularity: 82,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Tham_Lot_%28cave%29%2C_Entrance%2C_Thailand.jpg/800px-Tham_Lot_%28cave%29%2C_Entrance%2C_Thailand.jpg",
    accommodations: [
      { name: "Cave Lodge", type: "ลอดจ์", priceRange: "300-800 บาท/คืน", budgetLevel: "low" },
      { name: "โฮมสเตย์ปางมะผ้า", type: "โฮมสเตย์", priceRange: "400-700 บาท/คืน", budgetLevel: "low" },
    ],
    highlights: ["ล่องแพในถ้ำ", "หินงอกหินย้อย", "ฝูงนกนางแอ่น", "ลำน้ำลาง"],
    tips: ["ต้องจ้างไกด์ท้องถิ่นนำทาง 150 บาท/คน", "เตรียมรองเท้าที่เปียกน้ำได้"],
  },
  // ลำปาง
  {
    id: "chae-son",
    name: "น้ำพุร้อนแจ้ซ้อน",
    province: "ลำปาง",
    description: "อุทยานแห่งชาติแจ้ซ้อน มีน้ำพุร้อนธรรมชาติ บ่อน้ำแร่ น้ำตก และเส้นทางเดินป่าศึกษาธรรมชาติ",
    detailedDescription: "อุทยานแห่งชาติแจ้ซ้อน ตั้งอยู่ในอำเภอเมืองปาน จังหวัดลำปาง มีชื่อเสียงจากน้ำพุร้อนธรรมชาติที่มีอุณหภูมิสูงถึง 73°C สามารถต้มไข่ได้ มีบ่ออาบน้ำแร่ส่วนตัวและสาธารณะ น้ำตกแจ้ซ้อนสูง 7 ชั้น สวยงาม เส้นทางเดินป่าผ่านป่าดิบเขาที่อุดมสมบูรณ์",
    bestTime: "เช้า-บ่าย",
    bestMonths: "ตลอดทั้งปี",
    bestPeriod: "เช้า 08:00-16:00 น.",
    seasons: ["cool", "hot", "rainy"],
    budgetLevel: "low",
    budgetEstimate: "500-1,500 บาท/วัน",
    popularity: 78,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Chaeson_National_Park_%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B9%81%E0%B8%AB%E0%B9%88%E0%B8%87%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4%E0%B9%81%E0%B8%88%E0%B9%89%E0%B8%8B%E0%B9%89%E0%B8%AD%E0%B8%99_%28Dec_2021%29_-_img_01.jpg/800px-Chaeson_National_Park_%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B9%81%E0%B8%AB%E0%B9%88%E0%B8%87%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4%E0%B9%81%E0%B8%88%E0%B9%89%E0%B8%8B%E0%B9%89%E0%B8%AD%E0%B8%99_%28Dec_2021%29_-_img_01.jpg",
    accommodations: [
      { name: "บ้านพักอุทยาน", type: "บ้านพัก", priceRange: "600-1,500 บาท/คืน", budgetLevel: "low" },
      { name: "แจ้ซ้อน รีสอร์ท", type: "รีสอร์ท", priceRange: "1,500-3,000 บาท/คืน", budgetLevel: "medium" },
    ],
    highlights: ["น้ำพุร้อนธรรมชาติ", "ต้มไข่ในน้ำพุร้อน", "อาบน้ำแร่", "น้ำตกแจ้ซ้อน"],
    tips: ["นำไข่ไปต้มในน้ำพุร้อนได้", "เตรียมชุดว่ายน้ำสำหรับอาบน้ำแร่"],
  },
  // ลำพูน
  {
    id: "doi-khun-tan",
    name: "ดอยขุนตาล",
    province: "ลำพูน",
    description: "อุทยานแห่งชาติดอยขุนตาล มีอุโมงค์รถไฟที่ยาวที่สุดในไทย เส้นทางเดินป่า และจุดชมวิวทะเลหมอก",
    detailedDescription: "อุทยานแห่งชาติดอยขุนตาล เป็นอุทยานที่เข้าถึงได้โดยรถไฟเท่านั้น ผ่านอุโมงค์ขุนตาลที่ยาวที่สุดในประเทศไทย (1,352 เมตร) สร้างสมัยรัชกาลที่ 5 มีเส้นทางเดินป่าสู่ยอดดอย จุดชมวิวทะเลหมอก และที่กางเต็นท์บนยอดดอย เป็นสถานที่ที่เงียบสงบ เหมาะสำหรับผู้ที่รักธรรมชาติ",
    bestTime: "เช้าชมทะเลหมอก",
    bestMonths: "พฤศจิกายน - กุมภาพันธ์",
    bestPeriod: "เช้า 06:00-10:00 น.",
    seasons: ["cool"],
    budgetLevel: "low",
    budgetEstimate: "300-800 บาท/วัน",
    popularity: 75,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Doi_Khun_Tan_peak%2C_Thailand_-_panoramio.jpg/800px-Doi_Khun_Tan_peak%2C_Thailand_-_panoramio.jpg",
    accommodations: [
      { name: "เต็นท์อุทยาน", type: "เต็นท์", priceRange: "100-300 บาท/คืน", budgetLevel: "low" },
      { name: "บ้านพักอุทยาน", type: "บ้านพัก", priceRange: "600-1,200 บาท/คืน", budgetLevel: "low" },
    ],
    highlights: ["อุโมงค์รถไฟยาวที่สุดในไทย", "เดินทางโดยรถไฟ", "ทะเลหมอก", "กางเต็นท์บนดอย"],
    tips: ["เดินทางโดยรถไฟจากเชียงใหม่หรือลำปาง", "ต้องเดินเท้าขึ้นดอยประมาณ 1.5 ชม."],
  },
  // น่าน
  {
    id: "doi-samer-dao",
    name: "ดอยเสมอดาว",
    province: "น่าน",
    description: "จุดชมดาวและทะเลหมอกที่สวยที่สุดในน่าน ตั้งอยู่ในอุทยานแห่งชาติศรีน่าน มีลานหินกว้างสำหรับชมวิว",
    detailedDescription: "ดอยเสมอดาว อยู่ในเขตอุทยานแห่งชาติศรีน่าน อำเภอนาน้อย เป็นจุดชมวิวที่มีชื่อเสียงโด่งดัง มีลานหินกว้างยื่นออกไปจากหน้าผา สามารถชมทั้งดวงดาวในยามค่ำคืนและทะเลหมอกยามเช้า มีจุดชมวิว 2 จุดหลัก คือ ลานดอยเสมอดาวและลานดอยหลวง นอกจากนี้ยังมีสระน้ำธรรมชาติ ลานดาว และพื้นที่กางเต็นท์",
    bestTime: "ค่ำ-เช้ามืดเพื่อชมดาวและทะเลหมอก",
    bestMonths: "ตุลาคม - กุมภาพันธ์",
    bestPeriod: "ค่ำ 20:00 น. - เช้า 07:00 น.",
    seasons: ["cool"],
    budgetLevel: "low",
    budgetEstimate: "500-1,500 บาท/วัน",
    popularity: 88,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Sunset_Duo_tree_Doi_Samer_Dao_Sri_Nan_National_Park.jpg/800px-Sunset_Duo_tree_Doi_Samer_Dao_Sri_Nan_National_Park.jpg",
    accommodations: [
      { name: "ลานกางเต็นท์อุทยาน", type: "เต็นท์", priceRange: "30-225 บาท/คืน", budgetLevel: "low" },
      { name: "โฮมสเตย์นาน้อย", type: "โฮมสเตย์", priceRange: "500-1,000 บาท/คืน", budgetLevel: "low" },
    ],
    highlights: ["ชมดาวกลางคืน", "ทะเลหมอกยามเช้า", "ลานหินชมวิว", "ธรรมชาติเงียบสงบ"],
    tips: ["เตรียมถุงนอนและไฟฉาย", "ไม่มีร้านอาหาร ต้องเตรียมอาหารไปเอง"],
  },
  // พะเยา
  {
    id: "kwan-phayao",
    name: "กว๊านพะเยา",
    province: "พะเยา",
    description: "ทะเลสาบน้ำจืดขนาดใหญ่กลางเมืองพะเยา จุดชมพระอาทิตย์ตกสวยงาม มีเส้นทางจักรยานรอบกว๊าน",
    detailedDescription: "กว๊านพะเยา เป็นทะเลสาบน้ำจืดที่ใหญ่ที่สุดในภาคเหนือ ตั้งอยู่ใจกลางเมืองพะเยา มีพื้นที่ประมาณ 12,831 ไร่ เป็นแหล่งดูนก ตกปลา และชมพระอาทิตย์ตกที่สวยงามมาก มีเส้นทางจักรยานรอบกว๊าน วัดติโลกอารามอยู่กลางน้ำ อาหารขึ้นชื่อคือปลาส้มและกุ้งฝอยกว๊านพะเยา",
    bestTime: "เย็นเพื่อชมพระอาทิตย์ตก",
    bestMonths: "ตลอดทั้งปี",
    bestPeriod: "เย็น 16:00-18:30 น.",
    seasons: ["cool", "hot", "rainy"],
    budgetLevel: "low",
    budgetEstimate: "500-1,200 บาท/วัน",
    popularity: 80,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Sunset_at_Kwan_Phayao_%E0%B8%81%E0%B8%A7%E0%B9%8A%E0%B8%B2%E0%B8%99%E0%B8%9E%E0%B8%B0%E0%B9%80%E0%B8%A2%E0%B8%B2_%2825-12-2021%29_img_05.jpg/800px-Sunset_at_Kwan_Phayao_%E0%B8%81%E0%B8%A7%E0%B9%8A%E0%B8%B2%E0%B8%99%E0%B8%9E%E0%B8%B0%E0%B9%80%E0%B8%A2%E0%B8%B2_%2825-12-2021%29_img_05.jpg",
    accommodations: [
      { name: "โรงแรมริมกว๊าน", type: "โรงแรม", priceRange: "600-1,500 บาท/คืน", budgetLevel: "low" },
      { name: "Phayao Lake Resort", type: "รีสอร์ท", priceRange: "1,500-3,000 บาท/คืน", budgetLevel: "medium" },
    ],
    highlights: ["พระอาทิตย์ตก", "ปั่นจักรยานรอบกว๊าน", "วัดติโลกอาราม", "ปลาส้มพะเยา"],
    tips: ["เช่าจักรยานปั่นรอบกว๊าน ราคาถูก", "ลองชิมปลาส้มพะเยาของดีท้องถิ่น"],
  },
  // แพร่
  {
    id: "phae-muang-phi",
    name: "แพะเมืองผี",
    province: "แพร่",
    description: "เสาดินรูปร่างแปลกตาเกิดจากการกัดเซาะของน้ำและลมตลอดหลายล้านปี คล้ายแกรนด์แคนยอนขนาดย่อม",
    detailedDescription: "แพะเมืองผี เป็นปรากฏการณ์ทางธรรมชาติที่เกิดจากการกัดเซาะของน้ำฝนและลมเป็นเวลาหลายล้านปี ทำให้เกิดเสาดินและหน้าผาดินรูปร่างแปลกตาคล้ายเห็ดยักษ์ ตั้งอยู่ในอำเภอเมืองแพร่ มีทางเดินศึกษาธรรมชาติเป็นวงรอบ ระยะทางประมาณ 800 เมตร",
    bestTime: "เช้า-บ่าย",
    bestMonths: "ตลอดทั้งปี",
    bestPeriod: "เช้า 07:00-11:00 น.",
    seasons: ["cool", "hot"],
    budgetLevel: "low",
    budgetEstimate: "300-800 บาท/วัน",
    popularity: 72,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Phae_Mueang_Phi_Forest_Park2.jpg/800px-Phae_Mueang_Phi_Forest_Park2.jpg",
    accommodations: [
      { name: "โรงแรมในเมืองแพร่", type: "โรงแรม", priceRange: "500-1,200 บาท/คืน", budgetLevel: "low" },
    ],
    highlights: ["เสาดินรูปร่างแปลกตา", "ทางเดินศึกษาธรรมชาติ", "จุดถ่ายรูป"],
    tips: ["ไม่มีค่าเข้าชม", "ใช้เวลาเดินชมประมาณ 30-45 นาที"],
  },
  // อุตรดิตถ์
  {
    id: "sak-yai",
    name: "ต้นสักใหญ่",
    province: "อุตรดิตถ์",
    description: "ต้นสักทองที่ใหญ่ที่สุดในโลก อายุกว่า 1,500 ปี ในเขตอุทยานแห่งชาติต้นสักใหญ่",
    detailedDescription: "ต้นสักใหญ่ ตั้งอยู่ในเขตอุทยานแห่งชาติต้นสักใหญ่ อำเภอน้ำปาด จังหวัดอุตรดิตถ์ เป็นต้นสักทองที่ใหญ่ที่สุดในโลก มีอายุประมาณ 1,500 ปี ลำต้นมีเส้นรอบวง 9.87 เมตร สูงกว่า 37 เมตร เป็นสัญลักษณ์ของจังหวัดอุตรดิตถ์ รอบๆ มีป่าสักธรรมชาติที่สมบูรณ์ มีเส้นทางเดินป่าศึกษาธรรมชาติ",
    bestTime: "เช้า-บ่าย",
    bestMonths: "พฤศจิกายน - มีนาคม",
    bestPeriod: "เช้า 08:00-15:00 น.",
    seasons: ["cool", "hot"],
    budgetLevel: "low",
    budgetEstimate: "300-800 บาท/วัน",
    popularity: 65,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Ton_Sak_Yai.jpg/800px-Ton_Sak_Yai.jpg",
    accommodations: [
      { name: "ที่พักอุทยาน", type: "บ้านพัก", priceRange: "500-1,000 บาท/คืน", budgetLevel: "low" },
    ],
    highlights: ["ต้นสักใหญ่ที่สุดในโลก", "ป่าสักธรรมชาติ", "เส้นทางเดินป่า"],
    tips: ["อยู่ห่างจากตัวเมืองประมาณ 80 กม.", "ต้องใช้รถยนต์เดินทาง"],
  },
  // ตาก
  {
    id: "umphang",
    name: "น้ำตกทีลอซู",
    province: "ตาก",
    description: "น้ำตกที่ใหญ่และสวยที่สุดในประเทศไทย ตั้งอยู่ในเขตรักษาพันธุ์สัตว์ป่าอุ้มผาง มรดกโลกทางธรรมชาติ",
    detailedDescription: "น้ำตกทีลอซู เป็นน้ำตกที่ใหญ่ที่สุดในประเทศไทยและติดอันดับน้ำตกที่สวยงามที่สุดในเอเชีย ตั้งอยู่ในเขตรักษาพันธุ์สัตว์ป่าอุ้มผาง อำเภออุ้มผาง จังหวัดตาก เป็นส่วนหนึ่งของมรดกโลกทางธรรมชาติของ UNESCO น้ำตกมีความสูงประมาณ 250 เมตร กว้างกว่า 400 เมตร เดินทางต้องล่องแก่งและเดินป่าเข้าไป ใช้เวลาเดินทางประมาณ 3-4 ชั่วโมง",
    bestTime: "ช่วงปลายฝน-ต้นหนาว น้ำมาก สวยที่สุด",
    bestMonths: "ตุลาคม - ธันวาคม",
    bestPeriod: "เช้า 08:00-14:00 น.",
    seasons: ["rainy", "cool"],
    budgetLevel: "medium",
    budgetEstimate: "2,500-5,000 บาท/ทริป (3 วัน 2 คืน)",
    popularity: 92,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Thi_lo_su.jpg/800px-Thi_lo_su.jpg",
    accommodations: [
      { name: "แค้มป์ในป่า", type: "เต็นท์", priceRange: "รวมในแพ็คเกจทัวร์", budgetLevel: "medium" },
      { name: "ที่พักอุ้มผาง", type: "โฮมสเตย์/รีสอร์ท", priceRange: "500-2,000 บาท/คืน", budgetLevel: "medium" },
    ],
    highlights: ["น้ำตกที่ใหญ่ที่สุดในไทย", "ล่องแก่ง", "เดินป่า", "ธรรมชาติบริสุทธิ์"],
    tips: ["ต้องจองทัวร์เพราะเข้าเองไม่ได้", "เตรียมร่างกายให้พร้อม ต้องเดินป่า", "ถนนไป 1,219 โค้ง"],
  },
  // สุโขทัย
  {
    id: "ramkhamhaeng",
    name: "อุทยานแห่งชาติรามคำแหง",
    province: "สุโขทัย",
    description: "ป่าเบญจพรรณบนเขาหลวง มีน้ำตก ถ้ำ และเส้นทางเดินป่า จุดชมวิวบนยอดเขาหลวงสุโขทัย",
    detailedDescription: "อุทยานแห่งชาติรามคำแหง ครอบคลุมพื้นที่เขาหลวง สุโขทัย ซึ่งเป็นภูเขาหินปูนสูง 1,200 เมตร มีป่าเบญจพรรณที่สมบูรณ์ น้ำตกสายรุ้ง ถ้ำมังกร และเส้นทางเดินป่าสู่ยอดเขา ด้านบนมีจุดชมวิวที่สามารถมองเห็นทิวทัศน์ได้กว้างไกล ในเขตอุทยานมีพืชพรรณและสัตว์ป่าหลากหลายชนิด",
    bestTime: "เช้า",
    bestMonths: "พฤศจิกายน - มีนาคม",
    bestPeriod: "เช้า 06:00-14:00 น.",
    seasons: ["cool"],
    budgetLevel: "low",
    budgetEstimate: "500-1,200 บาท/วัน",
    popularity: 68,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Khao_Phra_Mae_Ya_Summit.jpg/800px-Khao_Phra_Mae_Ya_Summit.jpg",
    accommodations: [
      { name: "ลานกางเต็นท์", type: "เต็นท์", priceRange: "30-300 บาท/คืน", budgetLevel: "low" },
      { name: "โรงแรมในเมืองสุโขทัย", type: "โรงแรม", priceRange: "500-1,500 บาท/คืน", budgetLevel: "low" },
    ],
    highlights: ["ยอดเขาหลวง", "น้ำตกสายรุ้ง", "ถ้ำมังกร", "เส้นทางเดินป่า"],
    tips: ["เดินขึ้นยอดเขาใช้เวลา 3-4 ชม.", "เตรียมน้ำและอาหารให้เพียงพอ"],
  },
  // พิษณุโลก
  {
    id: "thung-salaeng-luang",
    name: "ทุ่งแสลงหลวง",
    province: "พิษณุโลก",
    description: "ทุ่งหญ้าสะวันนาขนาดใหญ่ที่สุดในประเทศไทย มีทุ่งดอกไม้ป่า ลำธาร และจุดชมวิวทะเลหมอก",
    detailedDescription: "อุทยานแห่งชาติทุ่งแสลงหลวง เป็นทุ่งหญ้าสะวันนาที่ใหญ่ที่สุดในไทย ครอบคลุมพื้นที่ในจังหวัดพิษณุโลกและเพชรบูรณ์ มีทุ่งหญ้ากว้างสลับกับป่าสน ในช่วงฤดูฝนจะมีดอกไม้ป่าบานสะพรั่งสีสันสดใส มีน้ำตกแก่งโสภา น้ำตกแก่งวังนาง และจุดชมทะเลหมอก",
    bestTime: "เช้า",
    bestMonths: "ตุลาคม - ธันวาคม (ทุ่งดอกไม้) / พ.ย.-ก.พ. (ทะเลหมอก)",
    bestPeriod: "เช้า 06:00-10:00 น.",
    seasons: ["rainy", "cool"],
    budgetLevel: "low",
    budgetEstimate: "500-1,500 บาท/วัน",
    popularity: 84,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/KaengSophaBelow.jpg/800px-KaengSophaBelow.jpg",
    accommodations: [
      { name: "ลานกางเต็นท์อุทยาน", type: "เต็นท์", priceRange: "30-300 บาท/คืน", budgetLevel: "low" },
      { name: "บ้านพักอุทยาน", type: "บ้านพัก", priceRange: "800-2,000 บาท/คืน", budgetLevel: "medium" },
    ],
    highlights: ["ทุ่งหญ้าสะวันนา", "ทุ่งดอกไม้ป่า", "ทะเลหมอก", "น้ำตกแก่งโสภา"],
    tips: ["ช่วงดอกไม้บานสวย ต.ค.-พ.ย.", "ต้องจองที่พักล่วงหน้า"],
  },
  // เพชรบูรณ์
  {
    id: "phu-thap-boek",
    name: "ภูทับเบิก",
    province: "เพชรบูรณ์",
    description: "จุดชมทะเลหมอกและไร่กะหล่ำปลีที่สูงที่สุดในไทย บนยอดเขาสูง 1,768 เมตร ทิวทัศน์ 360 องศา",
    detailedDescription: "ภูทับเบิก ตั้งอยู่ในอำเภอหล่มเก่า จังหวัดเพชรบูรณ์ เป็นยอดเขาสูง 1,768 เมตรจากระดับน้ำทะเล มีชื่อเสียงจากทะเลหมอกยามเช้าที่ปกคลุมไร่กะหล่ำปลีเป็นทิวแถว สร้างภาพที่สวยงามเป็นเอกลักษณ์ จุดชมวิวบนยอดภูสามารถมองเห็นทิวทัศน์ได้รอบ 360 องศา ในช่วงฤดูหนาวอุณหภูมิอาจลดต่ำถึง 0°C",
    bestTime: "เช้ามืดชมทะเลหมอกและพระอาทิตย์ขึ้น",
    bestMonths: "ตุลาคม - มกราคม",
    bestPeriod: "เช้ามืด 05:00-08:00 น.",
    seasons: ["cool"],
    budgetLevel: "medium",
    budgetEstimate: "1,500-3,000 บาท/วัน",
    popularity: 91,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Phu_Thap_Buek71.JPG/800px-Phu_Thap_Buek71.JPG",
    accommodations: [
      { name: "รีสอร์ทบนภู", type: "รีสอร์ท", priceRange: "1,500-4,000 บาท/คืน", budgetLevel: "medium" },
      { name: "โฮมสเตย์ม้ง", type: "โฮมสเตย์", priceRange: "500-1,000 บาท/คืน", budgetLevel: "low" },
      { name: "แกลมปิ้ง", type: "แกลมปิ้ง", priceRange: "3,000-6,000 บาท/คืน", budgetLevel: "high" },
    ],
    highlights: ["ทะเลหมอก", "ไร่กะหล่ำปลี", "วิว 360 องศา", "อากาศหนาวเย็น"],
    tips: ["ถนนขึ้นภูชัน ควรใช้รถขับเคลื่อน 4 ล้อ", "จองที่พักล่วงหน้า โดยเฉพาะช่วงปีใหม่"],
  },
  // พิจิตร
  {
    id: "bueng-si-fai",
    name: "บึงสีไฟ",
    province: "พิจิตร",
    description: "บึงน้ำจืดขนาดใหญ่ แหล่งดูนกและชมบัวบานในช่วงเช้า สวนสาธารณะริมน้ำร่มรื่น",
    detailedDescription: "บึงสีไฟ เป็นบึงน้ำจืดที่ใหญ่ที่สุดในจังหวัดพิจิตร มีพื้นที่ประมาณ 5,390 ไร่ เป็นแหล่งดูนกที่สำคัญ มีนกนานาชนิดกว่า 100 สายพันธุ์ ในช่วงเช้าบัวจะบานสวยเป็นพิเศษ รอบบึงมีสวนสาธารณะ เส้นทางวิ่งและปั่นจักรยาน รวมถึงจุดชมพระอาทิตย์ขึ้นและตก",
    bestTime: "เช้าตรู่ชมบัวบาน",
    bestMonths: "ตุลาคม - กุมภาพันธ์",
    bestPeriod: "เช้า 06:00-08:00 น.",
    seasons: ["cool"],
    budgetLevel: "low",
    budgetEstimate: "300-800 บาท/วัน",
    popularity: 60,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Skulptur_Riesenkrokodil_Pichit_Thailand.jpg/800px-Skulptur_Riesenkrokodil_Pichit_Thailand.jpg",
    accommodations: [
      { name: "โรงแรมในเมืองพิจิตร", type: "โรงแรม", priceRange: "400-1,000 บาท/คืน", budgetLevel: "low" },
    ],
    highlights: ["บัวบานยามเช้า", "ดูนก", "จุดชมพระอาทิตย์ขึ้น", "ปั่นจักรยาน"],
    tips: ["ไม่มีค่าเข้าชม", "นำกล้องส่องทางไกลมาดูนก"],
  },
  // กำแพงเพชร
  {
    id: "khlong-lan",
    name: "น้ำตกคลองลาน",
    province: "กำแพงเพชร",
    description: "น้ำตกขนาดใหญ่สูง 100 เมตร ในอุทยานแห่งชาติคลองลาน ป่าดิบเขาที่อุดมสมบูรณ์",
    detailedDescription: "น้ำตกคลองลาน ตั้งอยู่ในอุทยานแห่งชาติคลองลาน จังหวัดกำแพงเพชร เป็นน้ำตกขนาดใหญ่ที่ตกลงมาจากหน้าผาสูงประมาณ 100 เมตร มีน้ำตลอดทั้งปี แต่ช่วงฤดูฝนจะมีน้ำมากที่สุดและสวยงามมาก ในเขตอุทยานมีป่าดิบเขา ป่าดิบแล้ง และสัตว์ป่าหลากหลาย มีเส้นทางเดินป่าหลายเส้นทาง",
    bestTime: "เช้า-บ่าย",
    bestMonths: "กรกฎาคม - พฤศจิกายน",
    bestPeriod: "เช้า 08:00-15:00 น.",
    seasons: ["rainy", "cool"],
    budgetLevel: "low",
    budgetEstimate: "500-1,200 บาท/วัน",
    popularity: 70,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Klonglan_waterfall_01.jpg/800px-Klonglan_waterfall_01.jpg",
    accommodations: [
      { name: "บ้านพักอุทยาน", type: "บ้านพัก", priceRange: "800-2,000 บาท/คืน", budgetLevel: "low" },
      { name: "ลานกางเต็นท์", type: "เต็นท์", priceRange: "30-300 บาท/คืน", budgetLevel: "low" },
    ],
    highlights: ["น้ำตกสูง 100 เมตร", "ป่าดิบที่สมบูรณ์", "เส้นทางเดินป่า"],
    tips: ["ช่วงฤดูฝนน้ำแรง ระวังอันตราย", "เตรียมรองเท้าเดินป่า"],
  },
  // นครสวรรค์
  {
    id: "bueng-boraphet",
    name: "บึงบอระเพ็ด",
    province: "นครสวรรค์",
    description: "บึงน้ำจืดที่ใหญ่ที่สุดในประเทศไทย แหล่งดูนกระดับนานาชาติ ล่องเรือชมธรรมชาติ",
    detailedDescription: "บึงบอระเพ็ด เป็นบึงน้ำจืดที่ใหญ่ที่สุดในประเทศไทย มีพื้นที่ประมาณ 132,737 ไร่ ครอบคลุม 3 อำเภอ เป็นแหล่งดูนกที่สำคัญระดับนานาชาติ มีนกกว่า 180 ชนิด รวมถึงนกหายากหลายชนิด มีศูนย์อนุรักษ์จระเข้น้ำจืดพันธุ์ไทย สวนนกบึงบอระเพ็ด และบริการล่องเรือชมธรรมชาติ",
    bestTime: "เช้า",
    bestMonths: "พฤศจิกายน - กุมภาพันธ์ (ช่วงนกอพยพ)",
    bestPeriod: "เช้า 06:00-10:00 น.",
    seasons: ["cool"],
    budgetLevel: "low",
    budgetEstimate: "400-1,000 บาท/วัน",
    popularity: 73,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Fishing_on_Bueng_Boraphet.jpg/800px-Fishing_on_Bueng_Boraphet.jpg",
    accommodations: [
      { name: "โรงแรมในเมืองนครสวรรค์", type: "โรงแรม", priceRange: "400-1,200 บาท/คืน", budgetLevel: "low" },
    ],
    highlights: ["บึงน้ำจืดใหญ่ที่สุดในไทย", "ดูนก 180+ ชนิด", "ล่องเรือ", "จระเข้น้ำจืดพันธุ์ไทย"],
    tips: ["นำกล้องส่องทางไกลดูนก", "ล่องเรือช่วงเช้าสวยที่สุด"],
  },
  // อุทัยธานี
  {
    id: "huai-kha-khaeng",
    name: "ห้วยขาแข้ง",
    province: "อุทัยธานี",
    description: "เขตรักษาพันธุ์สัตว์ป่าห้วยขาแข้ง มรดกโลกทางธรรมชาติของ UNESCO ผืนป่าที่อุดมสมบูรณ์ที่สุดในเอเชียตะวันออกเฉียงใต้",
    detailedDescription: "เขตรักษาพันธุ์สัตว์ป่าห้วยขาแข้ง เป็นมรดกโลกทางธรรมชาติที่ได้รับการขึ้นทะเบียนจาก UNESCO ในปี 2534 เป็นผืนป่าที่มีความหลากหลายทางชีวภาพสูงที่สุดแห่งหนึ่งในเอเชียตะวันออกเฉียงใต้ มีสัตว์ป่าหายากหลายชนิด เช่น เสือโคร่ง ช้างป่า กระทิง และนกเงือก มีเส้นทางศึกษาธรรมชาติและหอดูสัตว์",
    bestTime: "เช้ามืด",
    bestMonths: "ธันวาคม - มีนาคม",
    bestPeriod: "เช้า 05:00-10:00 น.",
    seasons: ["cool"],
    budgetLevel: "medium",
    budgetEstimate: "1,500-3,000 บาท/วัน",
    popularity: 85,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%A2%E0%B8%82%E0%B8%B2%E0%B9%81%E0%B8%82%E0%B9%89%E0%B8%87_051.jpg/800px-%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%A2%E0%B8%82%E0%B8%B2%E0%B9%81%E0%B8%82%E0%B9%89%E0%B8%87_051.jpg",
    accommodations: [
      { name: "ที่พักเขตรักษาพันธุ์", type: "บ้านพัก", priceRange: "800-2,000 บาท/คืน", budgetLevel: "medium" },
    ],
    highlights: ["มรดกโลก UNESCO", "สัตว์ป่าหายาก", "ป่าดิบที่สมบูรณ์", "หอดูสัตว์"],
    tips: ["ต้องขออนุญาตเข้าพื้นที่ล่วงหน้า", "จำกัดจำนวนนักท่องเที่ยว"],
  },
];

export const getAttractionsByProvince = (province: string) =>
  attractions.filter((a) => a.province === province);

export const getAttractionsByBudget = (budget: BudgetLevel) =>
  attractions.filter((a) => a.budgetLevel === budget);

export const getAttractionsBySeason = (season: Season) =>
  attractions.filter((a) => a.seasons.includes(season));

export const getPopularAttractions = (limit = 10) =>
  [...attractions].sort((a, b) => b.popularity - a.popularity).slice(0, limit);

export const searchAttractions = (query: string) => {
  const q = query.toLowerCase();
  return attractions.filter(
    (a) =>
      a.name.toLowerCase().includes(q) ||
      a.province.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q)
  );
};
