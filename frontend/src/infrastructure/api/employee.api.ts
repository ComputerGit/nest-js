import apiClient from "../http/client";
import type { Employee } from "../../entities/employee/models/employee.model";
import type { CreateEmployeeDto } from "../../features/employee/types/create-employee.dto";

export const employeeApi = {
  async create(payload: CreateEmployeeDto): Promise<Employee> {
    const res = await apiClient.post("/employees", payload);
    return res.data;
  },
  //getAll()
  //getById
  //update id: string, payload: Partial<Employee>
  //remove
};
