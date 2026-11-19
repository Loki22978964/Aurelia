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

export interface MasterResponseDto {
  id: string;
  fullName: string;
  title: string;
  isActive: boolean;
  services: string[];
}

/** A client that can be turned into a master (GET /admin/users/master-candidates). */
export interface UserLookupDto {
  id: string;
  fullName: string;
  email: string;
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

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  phone: string;
}

export interface UserDto {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  expiration: string;
  userId: string;
  email: string;
  role: string;
}

export interface AppointmentResponseDto {
  id: string;
  appointmentDate: string; // UTC, ISO
  endTimeUtc: string;
  status: string;
  notes?: string | null;
  serviceId: string;
  serviceName: string;
  clientId: string;
  clientName: string;
  masterId: string;
  masterName: string;
  price: number;
}

export interface BookingWizardProps{
  initialServiceId?: string,
  isOpen: boolean,
  onClose: () => void
}

export interface ClientInfo {
  fullName: string;
  phone: string;
  email: string;
  comment?: string;
}

export interface Step1ServiceProps {
  selectedServiceId?: string;
  onSelectService: (serviceId: string) => void;
}

export interface Step2MasterProps {
  selectedServiceId?: string;
  selectedMasterId?: string;
  onSelectMaster: (masterId: string) => void;
}

export interface TimeSlotDto {
  startTimeUtc: string;
  endTimeUtc: string;
  isAvailable: boolean;
}

export interface Step3DateTimeProps {
  selectedMasterId?: string;
  selectedServiceId?: string; 
  selectedDateTime?: string;
  onSelectDateTime: (dateTimeUtc: string) => void;
}

export interface Step4SummaryProps {
  selectedServiceId?: string;
  selectedMasterId?: string;
  selectedDateTime?: string;
  onSuccess: () => void;
  onPendingChange?: (isPending: boolean) => void;
}

export interface CreateAppointmentDto {
  serviceId: string;
  masterId: string;
  startTimeUtc: string;
  comment?: string;
}

export interface AdminServiceDto{
  id: string,
  name: string,
  description: string | null,
  durationMinutes: number,
  price: number,
  isActive: boolean,
  categoryId: string,
  categoryName: string,
} 