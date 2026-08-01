import Review from '../models/Review.js';
import Submission from '../models/Submission.js';
import Hackathon from '../models/Hackathon.js';

// @desc    Submit project evaluation / review
// @route   POST /api/reviews
// @access  Private (Judge, Admin)
export const createReview = async (req, res, next) => {
  try {
    const { submissionId, scores, feedback } = req.body;

    const sub = await Submission.findById(submissionId);
    if (!sub) {
      return res.status(404).json({ success: false, message: 'Submission not found.' });
    }

    const hackathon = await Hackathon.findById(sub.hackathon);
    if (!hackathon) {
      return res.status(404).json({ success: false, message: 'Associated hackathon not found.' });
    }

    // Calculate total score from scores array
    let totalScore = 0;
    if (Array.isArray(scores)) {
      totalScore = scores.reduce((acc, curr) => acc + (Number(curr.marksAwarded) || 0), 0);
    }

    const existingReview = await Review.findOne({ submission: submissionId, judge: req.user._id });

    if (existingReview) {
      // Update existing review
      existingReview.scores = scores;
      existingReview.totalScore = totalScore;
      existingReview.feedback = feedback || existingReview.feedback;
      await existingReview.save();

      return res.json({
        success: true,
        message: 'Evaluation scorecard updated successfully!',
        data: existingReview,
      });
    }

    const review = await Review.create({
      submission: submissionId,
      judge: req.user._id,
      hackathon: sub.hackathon,
      scores: scores || [],
      totalScore,
      feedback: feedback || '',
    });

    res.status(201).json({
      success: true,
      message: 'Project evaluation and auditing cert submitted successfully!',
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get reviews for a submission
// @route   GET /api/reviews/submission/:submissionId
// @access  Public
export const getSubmissionReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ submission: req.params.submissionId })
      .populate('judge', 'name email avatar bio skills')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get reviews by current judge
// @route   GET /api/reviews/my
// @access  Private (Judge)
export const getMyReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ judge: req.user._id })
      .populate('submission', 'projectName liveDemoUrl githubRepo averageScore')
      .populate('hackathon', 'title theme')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
};
