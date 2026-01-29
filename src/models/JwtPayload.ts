export interface JwtPayload {
  sub: string;
  jti: string;
  userId: string;
  id: string;
  email: string;
  isAdmin: boolean;
  nbf?: number;
  exp?: number;
  iat?: number;
  [key: string]: any;
}
