import { Injectable } from '@nestjs/common';
import * as R from 'ramda';
import { ClientRepository } from './repositories/client.repository';
import { ClientCreateDto } from './dto/client-create.dto';
import { Client } from './entities/client.entity';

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

  async getClientList() {
    const clientList = await this.clientRepository.find();

    return R.map((clientItem: Client) => {
      const { firstName, lastName } = clientItem;
      const name = `${firstName} ${lastName}`;

      return R.pipe(
        R.assoc('name', name),
        R.omit(['id', 'firstName', 'lastName']),
      )(clientItem);
    }, clientList);
  }
}
