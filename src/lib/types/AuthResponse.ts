export interface AuthResponse {
  exp: number;
  token: string;
  user: User;
}

interface User {
  id: string;
  name: string;
  state: string;
  roles: string[];
  active: boolean;
  createdAt: string;
  updatedAt: string;
}
