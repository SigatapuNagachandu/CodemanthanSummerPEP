import express from 'express';
import {
  getHackathons,
  getHackathonById,
  createHackathon,
  updateHackathon,
  deleteHackathon,
  assignJudges,
} from '../controllers/hackathonController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getHackathons)
  .post(protect, authorize('organizer', 'admin'), createHackathon);

router.route('/:id')
  .get(getHackathonById)
  .put(protect, authorize('organizer', 'admin'), updateHackathon)
  .delete(protect, authorize('organizer', 'admin'), deleteHackathon);

router.put('/:id/judges', protect, authorize('organizer', 'admin'), assignJudges);

export default router;
