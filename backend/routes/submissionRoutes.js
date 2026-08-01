import express from 'express';
import {
  createSubmission,
  getSubmissionsByHackathon,
  getSubmissionById,
  updateSubmission,
  deleteSubmission,
} from '../controllers/submissionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, createSubmission);

router.get('/hackathon/:hackathonId', getSubmissionsByHackathon);

router.route('/:id')
  .get(getSubmissionById)
  .put(protect, updateSubmission)
  .delete(protect, deleteSubmission);

export default router;
