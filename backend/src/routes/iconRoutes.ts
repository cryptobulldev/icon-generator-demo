import { Router } from 'express';
import { IconController } from '../controllers/IconController';

export const createIconRoutes = (iconController: IconController): Router => {
  const router = Router();

  router.post('/generate', (req, res) => iconController.generateIcons(req, res));
  router.get('/styles', (req, res) => iconController.getStyles(req, res));

  return router;
};
