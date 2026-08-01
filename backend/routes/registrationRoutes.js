import express from 'express';
import {
  registerForHackathon,
  getMyRegistrations,
  getHackathonRegistrations,
  updateRegistrationStatus,
  cancelRegistration,
} from '../controllers/registrationController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, registerForHackathon);

router.get('/my', protect, getMyRegistrations);
router.get('/hackathon/:hackathonId', protect, authorize('organizer', 'admin', 'judge'), getHackathonRegistrations);
router.put('/:id/status', protect, authorize('organizer', 'admin'), updateRegistrationStatus);
router.delete('/:id', protect, cancelRegistration);

export default router;
