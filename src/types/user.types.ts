// === AUTH / USER ===

export type DocumentType = 'CC' | 'CE' | 'PASSPORT' | 'NIT';

export interface LoginRequest {
  username: string; // email
  password: string;
}

export interface LoginResponse {
  access_token: string;
  expires_in: number;
  refresh_token: string;
  token_type: string; // "Bearer"
}

export interface UserRegistrationRequest {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  document_type: DocumentType;
  document_number: string;
}

export interface UserResponse {
  id: string; // UUID
  email: string;
  first_name: string;
  last_name: string;
  document_type: string;
  document_number: string;
  status: 'ACTIVE' | 'INACTIVE';
  roles: string[];
}

export interface UpdateProfileRequest {
  first_name?: string;
  last_name?: string;
  current_password?: string;
  new_password?: string;
}
