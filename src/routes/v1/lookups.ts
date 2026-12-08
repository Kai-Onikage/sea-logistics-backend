import { Router } from 'express';

import { orderForm } from 'controllers/lookups';
import { checkJwt } from 'middleware/checkJwt';

const router = Router();

router.get('/order-form', [checkJwt], orderForm);

export default router;
