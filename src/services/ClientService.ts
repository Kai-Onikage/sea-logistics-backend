import { getRepository } from 'typeorm';

import { Client } from 'orm/entities/logistics/Client';
import { CustomError } from 'utils/response/custom-error/CustomError';

export type ClientInput = {
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  country: string;
  address: string;
};

export class ClientService {
  private clientRepository = getRepository(Client);

  async findAll(): Promise<Client[]> {
    return this.clientRepository.find({ order: { clientNumber: 'ASC' } });
  }

  async findOne(id: number): Promise<Client> {
    const client = await this.clientRepository.findOne(id);
    if (!client) {
      throw new CustomError(404, 'General', `Client with id:${id} not found.`, ['Client not found.']);
    }
    return client;
  }

  async create(data: ClientInput): Promise<Client> {
    const client = this.clientRepository.create({
      clientName: data.name,
      clientContactPerson: data.contactPerson,
      clientPhone: data.phone,
      clientEmail: data.email,
      clientCountry: data.country,
      clientAddress: data.address,
    });
    try {
      return await this.clientRepository.save(client);
    } catch (err) {
      throw new CustomError(409, 'Raw', `Client '${data.email}' can't be created.`, null, err);
    }
  }

  async update(id: number, data: ClientInput): Promise<Client> {
    const client = await this.findOne(id);
    client.clientName = data.name;
    client.clientContactPerson = data.contactPerson;
    client.clientPhone = data.phone;
    client.clientEmail = data.email;
    client.clientCountry = data.country;
    client.clientAddress = data.address;
    try {
      return await this.clientRepository.save(client);
    } catch (err) {
      throw new CustomError(409, 'Raw', `Client with id:${id} can't be saved.`, null, err);
    }
  }

  async remove(id: number): Promise<Client> {
    const client = await this.findOne(id);
    try {
      await this.clientRepository.delete(id);
    } catch (err) {
      // the client still has orders: the foreign key forbids deleting it
      throw new CustomError(409, 'Raw', `Client with id:${id} has orders and can't be deleted.`, null, err);
    }
    return client;
  }

  // business rule: the e-mail of a client is unique; `exceptId` is used when a client is edited
  async isEmailTaken(email: string, exceptId?: number): Promise<boolean> {
    const client = await this.clientRepository.findOne({ where: { clientEmail: email } });
    return Boolean(client) && client!.clientNumber !== exceptId;
  }
}
