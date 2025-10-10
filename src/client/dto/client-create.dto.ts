import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  MaxLength,
  IsEmail,
  IsMobilePhone,
  IsDateString,
  IsNumber,
  IsOptional,
  IsPositive,
  IsDecimal,
} from 'class-validator';

export class ClientCreateDto {
  @ApiProperty({
    description: 'First name of the client.',
    example: 'John',
    maxLength: 100,
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  firstName: string;

  @ApiProperty({
    description: 'Last name of the client.',
    example: 'Doe',
    maxLength: 100,
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  lastName: string;

  @ApiProperty({
    description: 'Full address of the client.',
    example: '123 Main St, Anytown, USA',
    maxLength: 255,
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  address: string;

  @ApiProperty({
    description: 'Unique email address of the client.',
    example: 'john.doe@example.com',
    maxLength: 150,
  })
  @IsNotEmpty()
  @IsEmail()
  @MaxLength(150)
  email: string;

  @ApiProperty({
    description: 'Cell phone number of the client.',
    example: '+15551234567',
    maxLength: 20,
  })
  @IsNotEmpty()
  @IsMobilePhone()
  @MaxLength(20)
  cellNumber: string;

  @ApiProperty({
    description: 'Date of birth of the client (ISO 8601 format: YYYY-MM-DD).',
    example: '1990-01-20',
    type: 'string', // Swagger uses 'string' for dates
    format: 'date',
  })
  @IsNotEmpty()
  @IsDateString()
  dateOfBirth: string;

  @ApiProperty({
    description: 'The company name the client is associated with.',
    example: 'Acme Corp',
    maxLength: 150,
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  companyName: string;

  @ApiProperty({
    description: 'The price associated with the client/service (precision: 10, scale: 2).',
    example: 99.99,
    type: 'number',
    format: 'float',
  })
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  // Note: IsDecimal can be used if you need strict string-based decimal validation.
  // Using IsNumber and IsPositive for standard numeric input.
  price: number;

  @ApiPropertyOptional({
    description: 'Any additional comments about the client.',
    example: 'Prefers communication via email.',
  })
  @IsOptional()
  @IsString()
  comments?: string;
}