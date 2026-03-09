import apiClient from "../../../infrastructure/http/client";
import type { CreateEmployeeDto } from "../types/create-employee.dto";

export const createEmployee = async (data: CreateEmployeeDto) => {
  return apiClient.post("/employee", data);
};
