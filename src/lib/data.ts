export type Employee = {
  id: string;
  name: string;
  department: 'Sales' | 'Engineering' | 'Marketing' | 'HR' | 'Finance' | 'IT' | 'Operations';
  performanceScore: number;
  attendance: number;
  projectsCompleted: number;
  rating: 'Excellent' | 'Good' | 'Average' | 'Poor';
  month: string;
};

export type Sale = {
  id: string;
  product: 'Starlight Sneakers' | 'Quantum Quench' | 'Pixel Puzzles' | 'Aero Drones';
  region: 'North America' | 'Europe' | 'Asia' | 'South America';
  date: Date;
  revenue: number;
  profit: number;
};

const PRODUCTS: Sale['product'][] = ['Starlight Sneakers', 'Quantum Quench', 'Pixel Puzzles', 'Aero Drones'];
const REGIONS: Sale['region'][] = ['North America', 'Europe', 'Asia', 'South America'];

function generateSalesData(): Sale[] {
  const sales: Sale[] = [];
  const today = new Date();
  const oneYearAgo = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());

  for (let i = 0; i < 200; i++) {
    const randomDate = new Date(oneYearAgo.getTime() + Math.random() * (today.getTime() - oneYearAgo.getTime()));
    const product = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
    const region = REGIONS[Math.floor(Math.random() * REGIONS.length)];
    const revenue = Math.floor(Math.random() * 2000) + 500;
    const profit = Math.floor(revenue * (Math.random() * 0.3 + 0.15));

    sales.push({
      id: `sale_${i}`,
      product,
      region,
      date: randomDate,
      revenue,
      profit,
    });
  }

  return sales;
}

export const salesData: Sale[] = generateSalesData();
