import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { ClientCreateDto } from './dto/client-create.dto';
import { ClientService } from './client.service';
import {
  ApiTags,
  ApiOperation,
  ApiBody,
  ApiCreatedResponse,
  ApiProperty,
} from '@nestjs/swagger';

class ClientIdResponse {
  @ApiProperty({
    description: 'The unique ID of the newly created client.',
    example: 42,
  })
  id: number;
}

@ApiTags('clients')
@Controller('clients')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a new client record.',
  })
  @ApiBody({
    type: ClientCreateDto,
    description: 'The full client data required for creation.',
  })
  @ApiCreatedResponse({
    description: 'Client successfully created.',
    type: ClientIdResponse, // Only show the ID in the response for simplicity
  })
  async createClient(@Body() clientCreateDto: ClientCreateDto): Promise<any> {
    console.log('clientCreateDto', clientCreateDto);

    // Invokes the service method
    const createdClient =
      await this.clientService.createClient(clientCreateDto);

    // Return a simplified response
    return { success: true};
  }
}
