import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import { CanteenSchema, Canteen } from './schema/canteen.schema';
import { MenuSchema, Menu } from './schema/menu.schema';
import { StudentSchema, Student } from './schema/students.schema';
import {
  OrderSchema,
  Order,
  ORDER_STATUS,
  PAYMENT_STATUS,
} from './schema/orders.schema';
import * as bcrypt from 'bcrypt';

dotenv.config();

const MONGO_URI =
  process.env.MONGODB_URL || 'mongodb://localhost:27017/canteen-app';

const db = mongoose.createConnection(MONGO_URI);

const CanteenModel = db.model('Canteen', CanteenSchema);
const MenuModel = db.model('Menu', MenuSchema);
const OrderModel = db.model('Order', OrderSchema);
const StudentModel = db.model('Student', StudentSchema);

async function seed() {
  try {
    await db.asPromise();
    console.log('Connected to MongoDB');

    // Clear existing data
    await CanteenModel.deleteMany({});
    await MenuModel.deleteMany({});
    await OrderModel.deleteMany({});
    console.log('Cleared existing data');

    const canteens: Canteen[] = [];
    const students: Student[] = [];
    const menus: Menu[] = [];
    const orders: Order[] = [];

    // Create 100 canteens
    for (let i = 0; i < 100; i++) {
      const canteen = await CanteenModel.create({
        canteen_name: `Canteen ${i + 1}`,
        email: `canteen${i + 1}@canteen.com`,
        password: 'canteen123',
        phone_number: `98765432${i}`,
        location: {
          city: 'Pune',
          state: 'Maharashtra',
          country: 'India',
          pin: '411001',
          address: `Address ${i + 1}, MG Road, Camp`,
        },
        bank_details: {
          account_holder_name: `Canteen ${i + 1}`,
          account_number: `123456789${i}`,
          ifsc_code: 'HDFC0000123',
          beneficary_bank_and_address: 'HDFC Bank, Pune',
        },
        cashfree_cred: {
          client_id: 'TEST-CASHFREEclientid',
          client_secret: 'TEST-CASHFREEsecret',
          api_key: 'TEST-CASHFREEapikey',
        },
        isActive: true,
        isOpen: true,
        pg_key: '',
        school_ids: [`6532c2e1a8a0a9b15e83d111`],
      });
      canteens.push(canteen);

      // Create 100 students for each canteen
      for (let j = 0; j < 100; j++) {
        const student = await StudentModel.create({
          trusteeId: new mongoose.Types.ObjectId(),
          schoolId: canteen.school_ids[0],
          name: `Student ${i + 1}-${j + 1}`,
          email: `student${i + 1}-${j + 1}@example.com`,
          password: 'student123',
          enrollment: `2025${i + 1}${j + 1}`,
        });
        students.push(student);
      }

      // Create a sample menu for each canteen
      const menu = await MenuModel.create({
        canteenId: canteen._id,
        trusteeId: new mongoose.Types.ObjectId(),
        schoolIds: [canteen.school_ids[0]],
        categories: [
          {
            name: 'Breakfast',
            items: Array.from({ length: 100 }, (_, k) => ({
              name: `Menu Item ${k + 1}`,
              price: 20 + (k % 10),
              isAvailable: k % 2 === 0, // Alternate availability
              quantity: 100,
              description: `Description for Menu Item ${k + 1}`,
              imageUrl: '',
              isVegetarian: true,
            })),
          },
        ],
      });
      menus.push(menu);

      // Create 100 orders for each student in the canteen
      for (let j = 0; j < 100; j++) {
        const order = await OrderModel.create({
          canteen_id: canteen._id,
          school_id: menu.schoolIds[0],
          student_id: students[j]._id,
          net_amount: 200, // Random order total
          order_items: menu.categories[0].items.slice(0, 2).map((item) => ({
            name: item.name,
            quantity: 1,
            price: item.price,
          })),
          order_status: ORDER_STATUS.PENIDNG, // Fixed typo
          payment_status: PAYMENT_STATUS.PENDING,
          trustee_id: menu.trusteeId,
          collect_id: new mongoose.Types.ObjectId(),
          order_date: new Date(),
        });
        orders.push(order);
      }

      console.log(
        `Canteen ${i + 1} seeded with 100 students, menu, and orders.`,
      );
    }

    console.log('✅ Seed complete.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seed();
