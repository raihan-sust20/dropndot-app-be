import { Injectable, Logger } from '@nestjs/common';
import { Repository } from 'typeorm';
import * as R from 'ramda';
import { Client } from '../entities/client.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ClientRepository extends Repository<Client> {
  private readonly logger = new Logger(ClientRepository.name);

  constructor(
    @InjectRepository(Client)
    private ClientBaseRepository: Repository<Client>,
  ) {
    super(
      ClientBaseRepository.target,
      ClientBaseRepository.manager,
      ClientBaseRepository.queryRunner,
    );
  }
}