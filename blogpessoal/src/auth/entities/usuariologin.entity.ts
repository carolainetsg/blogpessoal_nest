/* eslint-disable prettier/prettier */
import { ApiProperty } from '@nestjs/swagger';
/* eslint-disable prettier/prettier */
export class UsuarioLogin {

    @ApiProperty()
    public usuario: string

    @ApiProperty()
    public senha: string
}