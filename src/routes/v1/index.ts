import { Router } from 'express';

import auth from './auth';
import clients from './clients';
import lookups from './lookups';
import orders from './orders';
import users from './users';

const router = Router();

router.use('/auth', auth);
router.use('/users', users);
router.use('/clients', clients);
router.use('/orders', orders);
router.use('/lookups', lookups);

export default router;
