// scripts/seed.ts
import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import { CanteenSchema, Canteen } from '../src/schema/canteen.schema';
import { MenuSchema, Menu } from '../src/schema/menu.schema';
import { StudentSchema } from '../src/schema/students.schema';
import {
  OrderSchema,
  Order,
  ORDER_STATUS,
  PAYMENT_STATUS,
} from '../src/schema/orders.schema';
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

    // Create a sample canteen
    const canteen = await CanteenModel.create({
      canteen_name: 'Sunrise Canteen',
      email: 'sunrise@canteen.com',
      password: 'canteen123',
      phone_number: '9876543210',
      location: {
        city: 'Pune',
        state: 'Maharashtra',
        country: 'India',
        pin: '411001',
        address: 'MG Road, Camp',
      },
      bank_details: {
        account_holder_name: 'Sunrise Canteen',
        account_number: '1234567890',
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
      school_ids: ['6532c2e1a8a0a9b15e83d111'],
    });

    console.log('Canteen created:', canteen._id);

    const student = await StudentModel.create({
      trusteeId: new mongoose.Types.ObjectId(),
      schoolId: canteen.school_ids[0],
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'student123',
      enrollment: '202501',
    });

    console.log('Student created:', student._id);

    // Create a sample menu for that canteen
    const menu = await MenuModel.create({
      canteenId: canteen._id,
      trusteeId: new mongoose.Types.ObjectId(),
      schoolIds: [student.schoolId],
      categories: [
        {
          name: 'Breakfast',
          items: [
            {
              name: 'Poha',
              price: 25,
              isAvailable: true,
              quantity: 50,
              description: 'Lightly spiced flattened rice with veggies',
              imageUrl: '',
              isVegetarian: true,
            },
            {
              name: 'Idli Sambhar',
              price: 30,
              isAvailable: true,
              quantity: 30,
              isVegetarian: true,
            },
          ],
        },
      ],
    });

    console.log('Menu created:', menu._id);

    // Create a sample order
    const order = await OrderModel.create({
      canteen_id: canteen._id,
      school_id: menu.schoolIds[0],
      student_id: student._id,
      net_amount: 55,
      order_items: [
        { name: 'Poha', quantity: 1, price: 25 },
        { name: 'Idli Sambhar', quantity: 1, price: 30 },
      ],
      order_status: ORDER_STATUS.PENIDNG,
      payment_status: PAYMENT_STATUS.PENDING,
      trustee_id: menu.trusteeId,
      collect_id: new mongoose.Types.ObjectId(),
      order_date: new Date(),
    });

    console.log('Order created:', order._id);

    console.log('\n✅ Seed complete.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seed();
