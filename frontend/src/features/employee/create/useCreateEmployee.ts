import { useCallback, useState } from "react";
import type { CreateEmployeeDto } from "../types/create-employee.dto";
import { AddressType, EmployeeRoleType } from "../types/employee.types";

export const useCreateEmployee = () => {
  const [formData, setFormData] = useState<CreateEmployeeDto>({
    empId: "",
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    bloodGroup: "O+",
    gender: "MALE",
    dob: "",
    role: EmployeeRoleType.USER,
    hireDate: "",
    status: "ACTIVE",
    addresses: [
      {
        type: AddressType.HOME,
        street: "",
        city: "",
        state: "",
        postalCode: "",
        country: "India",
      },
    ],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Handle basic field change
   */
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;

      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    },
    [],
  );

  /**
   * Handle address field change
   */
  const handleAddressChange = useCallback(
    (
      index: number,
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    ) => {
      const { name, value } = e.target;

      setFormData((prev) => {
        const updatedAddresses = [...prev.addresses];

        updatedAddresses[index] = {
          ...updatedAddresses[index],
          [name]: value,
        };

        return {
          ...prev,
          addresses: updatedAddresses,
        };
      });
    },
    [],
  );

  /**
   * Add new address
   */
  const addAddress = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      addresses: [
        ...prev.addresses,
        {
          type: AddressType.HOME,
          street: "",
          city: "",
          state: "",
          postalCode: "",
          country: "India",
        },
      ],
    }));
  }, []);

  /**
   * Remove address
   */
  const removeAddress = useCallback((index: number) => {
    setFormData((prev) => ({
      ...prev,
      addresses: prev.addresses.filter((_, i) => i !== index),
    }));
  }, []);

  /**
   * Submit form
   */
  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      try {
        setIsLoading(true);
        setError(null);

        console.log("Submitting Employee:", formData);

        // Example API call
        // await employeeApi.createEmployee(formData)

        // simulate API
        await new Promise((resolve) => setTimeout(resolve, 1000));

        alert("Employee created successfully!");

        setIsLoading(false);
      } catch (err: any) {
        setError(err.message || "Failed to create employee");
        setIsLoading(false);
      }
    },
    [formData],
  );

  return {
    formData,
    isLoading,
    error,
    handleChange,
    handleAddressChange,
    addAddress,
    removeAddress,
    handleSubmit,
  };
};
