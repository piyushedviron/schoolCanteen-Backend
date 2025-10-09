import {
  Injectable,
  ConflictException,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { Student } from '../schema/students.schema';
import { CreateStudentDto } from 'src/dto/student/create-student-dto';
import { JwtService } from '@nestjs/jwt';
import { log } from 'console';

@Injectable()
export class StudentService {
  constructor(
    @InjectModel(Student.name) private studentModel: Model<Student>,
    private jwtService: JwtService,
  ) {}

  async createStudent(data: CreateStudentDto) {
    const existing = await this.studentModel.findOne({ email: data.email });
    if (existing) throw new ConflictException('Student already exists');
    const newStudent = new this.studentModel(data);
    await newStudent.save();
    const { password: _, ...result } = newStudent.toObject();
    return result;
  }

  async findAllStudents() {
    return this.studentModel.find();
  }

  async findStudentById(id: string) {
    const student = await this.studentModel.findById(id);
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }

  async updateStudent(id: string, data: Partial<Student>) {
    const updatedStudent = await this.studentModel
      .findByIdAndUpdate(id, data, { new: true })
      .exec();

    if (!updatedStudent) {
      throw new NotFoundException('Student not found');
    }

    return updatedStudent;
  }

  async removeStudent(id: string) {
    const deletedStudent = await this.studentModel.findByIdAndDelete(id);
    if (!deletedStudent) {
      throw new NotFoundException('Student not found');
    }
    return deletedStudent;
  }

  async validateUser(email: string, password: string) {
    const student = await this.studentModel.findOne({ email });
    console.log(student,email);
    if (!student) return null;

    const isMatch = await bcrypt.compare(password, student.password);
    console.log(isMatch, password, student.password);

    if (!isMatch) return null;
    return student;
  }

  async login(email: string, password: string) {
    const student = await this.validateUser(email, password);
    console.log(email, password);
    if (!student) throw new NotFoundException('Invalid credentials');

    const payload = {
      email: student.email,
      sub: student._id,
      name: student.name,
    };
    return {
      access_token: this.jwtService.sign(payload),
      student: {
        _id: student._id,
        email: student.email,
        name: student.name,
      },
    };
  }

  async verifyToken(token: string) {
    try {
      return this.jwtService.verify(token);
    } catch {
      throw new NotFoundException('Invalid token');
    }
  }
}
