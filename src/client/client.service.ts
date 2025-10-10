import { Injectable } from '@nestjs/common';
import { ClientRepository } from './repositories/client.repository';
import { ClientCreateDto } from './dto/client-create.dto';

@Injectable()
export class ClientService {
  constructor(private clientRepository: ClientRepository) {}

  async createClient(clientCreateDto: ClientCreateDto) {
    await this.clientRepository
      .createQueryBuilder()
      .insert()
      .values(clientCreateDto)
      .execute();
  }
}
