/* eslint-disable no-useless-catch */
import {
  Resolver,
  Mutation,
  Query,
  Args,
  ObjectType,
  Field,
} from '@nestjs/graphql';
import { StudentService } from './student.service';
import { LoginStudentInput } from '../dto/student/login-student-dto';
import { Student } from '../schema/students.schema';

@ObjectType()
class LoginResponse {
  @Field()
  access_token: string;

  @Field(() => Student)
  student: Student;
}

@Resolver(() => Student)
export class StudentResolver {
  constructor(private readonly studentService: StudentService) {}

  @Mutation(() => LoginResponse)
  async studentLogin(@Args('loginData') loginData: LoginStudentInput) {
    try {
      return await this.studentService.login(
        loginData.email,
        loginData.password,
      );
    } catch (error) {
      throw error;
    }
  }
}
