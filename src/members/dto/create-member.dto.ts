import { IsDateString, IsEnum, IsNotEmpty, IsString } from "class-validator";
import {members_gender} from "../../../generated/prisma/enums"

export class CreateMemberDto {
    @IsNotEmpty()
    @IsString()
    name: string
    @IsNotEmpty()
    @IsEnum(members_gender)
    gender: members_gender
    @IsNotEmpty()
    @IsDateString()
    birth_date: string
}
