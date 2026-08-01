import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema(
  {
    projectName: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
    },
    problemStatement: {
      type: String,
      required: [true, 'Problem statement is required'],
    },
    solution: {
      type: String,
      required: [true, 'Solution summary is required'],
    },
    description: {
      type: String,
      required: [true, 'Detailed project description is required'],
    },
    githubRepo: {
      type: String,
      required: [true, 'GitHub repository URL is required'],
    },
    liveDemoUrl: {
      type: String,
      default: '',
    },
    techStack: [
      {
        type: String,
        trim: true,
      },
    ],
    screenshots: [
      {
        type: String,
      },
    ],
    presentationPdf: {
      type: String,
      default: '',
    },
    demoVideoLink: {
      type: String,
      default: '',
    },
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      required: true,
    },
    hackathon: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hackathon',
      required: true,
    },
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Under Review', 'Approved', 'Rejected'],
      default: 'Under Review',
    },
    averageScore: {
      type: Number,
      default: 0,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// One submission per team per hackathon
submissionSchema.index({ hackathon: 1, team: 1 }, { unique: true });

const Submission = mongoose.model('Submission', submissionSchema);
export default Submission;
