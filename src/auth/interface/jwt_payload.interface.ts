import { Roles } from 'src/enum/roles.enum';

export interface JWTPayload {
  sub: string;
  rol: Roles;
  user: string;
}
