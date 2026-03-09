// frontend/src/features/employee/types/create-employee.dto.ts

import type { BloodType } from "../../../entities/employee/models/employee.model";
import type {
  AddressDto,
  EmployeeRoleType,
} from "../../../features/employee/types/employee.types";

export type CreateEmployeeDto = {
  empId: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  bloodGroup: BloodType;
  gender: "MALE" | "FEMALE" | "OTHER";
  dob: string;
  role: EmployeeRoleType;
  hireDate: string;
  status: "ACTIVE" | "INACTIVE";
  addresses: AddressDto[];
};
