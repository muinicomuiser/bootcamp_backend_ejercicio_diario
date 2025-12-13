import { Roles } from 'src/enum/roles.enum';

export class Usuario {
  id: string;
  username: string;
  password_hash: string;
  rol: Roles;
  active: boolean;
}
