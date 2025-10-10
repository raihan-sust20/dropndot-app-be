import { Body, Controller, Post, HttpCode, HttpStatus, Get } from '@nestjs/common';
import { ClientCreateDto } from './dto/client-create.dto';
import { ClientService } from './client.service';
import {
  ApiTags,
  ApiOperation,
  ApiBody,
  ApiCreatedResponse,
  ApiProperty,
} from '@nestjs/swagger';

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
  })
  async createClient(@Body() clientCreateDto: ClientCreateDto): Promise<any> {
    console.log('clientCreateDto', clientCreateDto);

    // Invokes the service method
    const createdClient =
      await this.clientService.createClient(clientCreateDto);

    // Return a simplified response
    return { success: true };
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get a list of all clients.',
  })
  async getClientList() {
    return this.clientService.getClientList();
  }
}
