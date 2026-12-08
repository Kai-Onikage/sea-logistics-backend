import { Router } from 'express';

import { list, show, create, edit, destroy } from 'controllers/clients';
import { checkJwt } from 'middleware/checkJwt';
import { checkRole } from 'middleware/checkRole';
import { validatorCreate, validatorEdit } from 'middleware/validation/clients';

const router = Router();

router.get('/', [checkJwt], list);

router.get('/:id([0-9]+)', [checkJwt], show);

router.post('/', [checkJwt, checkRole(['ADMINISTRATOR']), validatorCreate], create);

router.put('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR']), validatorEdit], edit);

router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroy);

export default router;
