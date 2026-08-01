import express from 'express';
import {
  createTeam,
  getMyTeams,
  getTeamsByHackathon,
  joinTeam,
  removeMember,
  deleteTeam,
} from '../controllers/teamController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, createTeam);

router.get('/my', protect, getMyTeams);
router.get('/hackathon/:hackathonId', getTeamsByHackathon);
router.post('/join', protect, joinTeam);
router.put('/:id/remove', protect, removeMember);
router.delete('/:id', protect, deleteTeam);

export default router;
