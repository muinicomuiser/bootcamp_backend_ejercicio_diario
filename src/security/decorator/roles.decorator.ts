import { SetMetadata } from '@nestjs/common';
import { Roles } from 'src/enum/roles.enum';

export const CLAVE = 'roles_autorizados';
export const RolesPermitidos = (...params: Roles[]) =>
  SetMetadata(CLAVE, params);
