/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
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

@Injectable()
export class StudentService {
  constructor(
    @InjectModel(Student.name) private studentModel: Model<Student>,
    private jwtService: JwtService,
  ) {}

  async createStudent(data: CreateStudentDto) {
    try {
      const existing = await this.studentModel.findOne({ email: data.email });
      if (existing) throw new ConflictException('Student already exists');
      const newStudent = new this.studentModel(data);
      await newStudent.save();
      const { password: _, ...result } = newStudent.toObject();
      return result;
    } catch (error) {
      if (error instanceof ConflictException) throw error;
      throw new InternalServerErrorException(
        `Failed to create student: ${error.message}`,
      );
    }
  }

  async findAllStudents() {
    try {
      return await this.studentModel.find();
    } catch (error) {
      throw new InternalServerErrorException(
        `Failed to find students: ${error.message}`,
      );
    }
  }

  async findStudentById(id: string) {
    try {
      const student = await this.studentModel.findById(id);
      if (!student) throw new NotFoundException('Student not found');
      return student;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Failed to find student: ${error.message}`,
      );
    }
  }

  async updateStudent(id: string, data: Partial<Student>, student) {
    try {
      console.log(student, id, data);
      const updatedStudent = await this.studentModel
        .findByIdAndUpdate(student.userId, data, { new: true })
        .exec();

      console.log(updatedStudent);

      if (!updatedStudent) {
        throw new NotFoundException('Student not found');
      }

      return updatedStudent;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Failed to update student: ${error.message}`,
      );
    }
  }

  async removeStudent(id: string) {
    try {
      const deletedStudent = await this.studentModel.findByIdAndDelete(id);
      if (!deletedStudent) {
        throw new NotFoundException('Student not found');
      }
      return deletedStudent;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Failed to remove student: ${error.message}`,
      );
    }
  }

  async validateUser(email: string, password: string) {
    try {
      const student = await this.studentModel.findOne({ email });
      console.log(student, email);
      if (!student) return null;

      const isMatch = await bcrypt.compare(password, student.password);
      console.log(isMatch, password, student.password);

      if (!isMatch) return null;
      return student;
    } catch (error) {
      throw new InternalServerErrorException(
        `Failed to validate user: ${error.message}`,
      );
    }
  }

  async login(email: string, password: string) {
    try {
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
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Failed to login: ${error.message}`,
      );
    }
  }

  verifyToken(token: string) {
    try {
      return this.jwtService.verify(token);
    } catch {
      throw new NotFoundException('Invalid token');
    }
  }

  async validateStudent(token: string): Promise<any | null> {
    try {
      const decodedPayload = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET,
      });

      const student = await this.studentModel.findById(decodedPayload.sub);

      if (!student) {
        throw new NotFoundException('Student not found');
      }
      return student;
    } catch (error) {
      console.log(error.message);

      return null;
    }
  }
}
