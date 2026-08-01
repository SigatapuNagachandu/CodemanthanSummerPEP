import mongoose from 'mongoose';
import Submission from './Submission.js';

const scoreItemSchema = new mongoose.Schema({
  criterionName: { type: String, required: true },
  marksAwarded: { type: Number, required: true, min: 0 },
  maxMarks: { type: Number, required: true, default: 20 },
});

const reviewSchema = new mongoose.Schema(
  {
    submission: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Submission',
      required: true,
    },
    judge: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    hackathon: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hackathon',
      required: true,
    },
    scores: [scoreItemSchema],
    totalScore: {
      type: Number,
      default: 0,
    },
    feedback: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

// One review per judge per submission
reviewSchema.index({ submission: 1, judge: 1 }, { unique: true });

// Static method to calculate average score for a submission
reviewSchema.statics.calcAverageScore = async function (submissionId) {
  const obj = await this.aggregate([
    {
      $match: { submission: new mongoose.Types.ObjectId(submissionId) },
    },
    {
      $group: {
        _id: '$submission',
        avgScore: { $avg: '$totalScore' },
        numReviews: { $sum: 1 },
      },
    },
  ]);

  if (obj.length > 0) {
    await Submission.findByIdAndUpdate(submissionId, {
      averageScore: Math.round(obj[0].avgScore * 10) / 10,
      reviewCount: obj[0].numReviews,
      status: 'Approved',
    });
  } else {
    await Submission.findByIdAndUpdate(submissionId, {
      averageScore: 0,
      reviewCount: 0,
      status: 'Under Review',
    });
  }
};

// Call calcAverageScore after save
reviewSchema.post('save', async function () {
  await this.constructor.calcAverageScore(this.submission);
});

// Call calcAverageScore after remove / deleteOne
reviewSchema.post('findOneAndDelete', async function (doc) {
  if (doc) {
    await doc.constructor.calcAverageScore(doc.submission);
  }
});

const Review = mongoose.model('Review', reviewSchema);
export default Review;
