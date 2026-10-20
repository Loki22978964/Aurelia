export type UserRole = "Admin" | "Master" | "Customer";

export type AppointmentStatus =
  | "Pending"
  | "Confirmed"
  | "Cancelled"
  | "Completed";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  token: string;
}

export interface UserMeDto {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
}

export interface ServiceCategoryDto {
  id: string;
  name: string;
  description?: string;
}

export interface ServiceDto {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  price: number;
  isActive: boolean;
}

export interface MasterBriefDto {
  id: string;
  fullName: string;
  title: string;
  isActive: boolean;
}

export interface MasterDto extends MasterBriefDto {
  services: string[];
}

export interface AppointmentResponseDto {
  id: string;
  appointmentDate: string;
  endTimeUtc: string;
  status: AppointmentStatus;
  notes?: string;
  serviceId: string;
  serviceName: string;
  clientId: string;
  clientName: string;
  masterId: string;
  masterName: string;
  price: number;
}

export interface CreateAppointmentRequest {
  masterId: string;
  serviceId: string;
  startTimeUtc: string;
  notes?: string;
}

export interface CategoryWithServicesDto {
  id: string;
  name: string;
  description: string;
  services: ServiceDto[];
}
