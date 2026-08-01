import express from 'express';
import {
  createReview,
  getSubmissionReviews,
  getMyReviews,
} from '../controllers/reviewController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, authorize('judge', 'admin'), createReview);

router.get('/submission/:submissionId', getSubmissionReviews);
router.get('/my', protect, authorize('judge', 'admin'), getMyReviews);

export default router;
