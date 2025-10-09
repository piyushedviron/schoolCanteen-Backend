import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { StudentService } from './student.service';
import { JwtAuthGuard } from './jwt-auth-guard';
import { CreateStudentDto } from '../dto/student/create-student-dto';

@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Post()
  create(@Body() body: CreateStudentDto): Promise<any> {
    console.log(body);
    return this.studentService.createStudent(body);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(): Promise<any> {
    return this.studentService.findAllStudents();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.studentService.findStudentById(id);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(@Param('id') id: string, @Body() body) {
    return this.studentService.updateStudent(id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.studentService.removeStudent(id);
  }
}
