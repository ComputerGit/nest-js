import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { CreateEmployeeService } from '../application/services/create-employee.service';
import { CreateEmployeeDto } from '../application/dto/create-employee.dto';

import { Roles } from 'src/common/decorators/roles.decorator';

@Controller('employees')
export class EmployeeController {
  constructor(private readonly createEmployeeService: CreateEmployeeService) {}

  @Roles('ADMIN')
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createEmployee(
    @Body() createEmployeeDto: CreateEmployeeDto,
  ): Promise<{ message: string }> {
    await this.createEmployeeService.execute(createEmployeeDto);

    return {
      message: 'Employee created successfully',
    };
  }
}
