import { Request, Response, NextFunction } from 'express';

import { ClientResponseDTO } from 'dto/ClientResponseDTO';
import { ClientService } from 'services/ClientService';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const { name, contactPerson, phone, email, country, address } = req.body;
  try {
    const client = await new ClientService().create({
      name: name.trim(),
      contactPerson: contactPerson.trim(),
      phone: phone.trim(),
      email: email.trim(),
      country: country.trim(),
      address: address.trim(),
    });
    res.customSuccess(201, 'Client successfully created.', new ClientResponseDTO(client));
  } catch (err) {
    return next(err);
  }
};
