import { Request, Response, NextFunction } from 'express';

import { ClientResponseDTO } from 'dto/ClientResponseDTO';
import { ClientService } from 'services/ClientService';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const { name, contactPerson, phone, email, country, address } = req.body;
  try {
    const client = await new ClientService().update(Number(req.params.id), {
      name: name.trim(),
      contactPerson: contactPerson.trim(),
      phone: phone.trim(),
      email: email.trim(),
      country: country.trim(),
      address: address.trim(),
    });
    res.customSuccess(200, 'Client successfully saved.', new ClientResponseDTO(client));
  } catch (err) {
    return next(err);
  }
};
