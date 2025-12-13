import { Roles } from 'src/enum/roles.enum';

/** Contenido que tendrá el JWT */
export interface JWTPayload {
  sub: string; // Sujeto del JWT. Identifica a la entidad a la que hace referencia (el usuario). Acá se usará el ID de usuario.
  rol: Roles; // Rol del usuario
  user: string; // Nombre del usuairo
}
