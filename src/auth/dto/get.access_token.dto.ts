import { ApiProperty } from '@nestjs/swagger';

/** DTO para entregar el JWT */
export class GetAccessTokenDTO {
  @ApiProperty()
  access_token: string;
}
