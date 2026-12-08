import { Client } from 'orm/entities/logistics/Client';

export class ClientResponseDTO {
  id: number;
  name: string; // field renamed from clientName for the API
  contactPerson: string;
  phone: string;
  email: string;
  country: string;
  address: string;

  constructor(client: Client) {
    this.id = client.clientNumber;
    this.name = client.clientName;
    this.contactPerson = client.clientContactPerson;
    this.phone = client.clientPhone;
    this.email = client.clientEmail;
    this.country = client.clientCountry;
    this.address = client.clientAddress;
  }
}
