export interface User {
  username?: string;
  password: string;
  email: string;
  token?: string;
}

export const users: User[] = [];
