// generate-jwt.ts
import * as jwt from 'jsonwebtoken';
import * as dotenv from 'dotenv';

dotenv.config();

const payload = {
  id: '68ee32f5c83d222763fc89e9',
  email: 'sunrise@canteen.com',
};

const secret = process.env.JWT_CANTEEN_SECRET || 'fallback-secret';

const token = jwt.sign(payload, secret, {
  expiresIn: process.env.JWT_EXPIRES_IN,
});

console.log('JWT:', token);
