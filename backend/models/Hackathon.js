import mongoose from 'mongoose';

const judgingCriterionSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g. "Innovation", "Technical Complexity", "UI/UX"
  weight: { type: Number, default: 20 },  // e.g. 20 marks
  description: { type: String, default: '' }
});

const hackathonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Hackathon title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    theme: {
      type: String,
      required: [true, 'Theme is required'],
      default: 'Agentic AI & Web3 Innovation',
    },
    mode: {
      type: String,
      enum: ['Online', 'Offline', 'Hybrid'],
      default: 'Online',
    },
    venue: {
      type: String,
      default: 'CodeManthan Global Sandbox Hub',
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    registrationDeadline: {
      type: Date,
      required: true,
    },
    bannerImage: {
      type: String,
      default: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&auto=format&fit=crop&q=80',
    },
    prizePool: {
      type: String,
      default: '$50,000 in Global Grants + Security Certs',
    },
    maxTeamSize: {
      type: Number,
      default: 4,
      min: 1,
      max: 10,
    },
    rules: {
      type: [String],
      default: [
        'All code must be written during the event timeframe.',
        'Use of AI proctoring logs is mandatory during code compilation.',
        'No plagiarism or direct copy-pasting of full public repositories.',
      ],
    },
    judgingCriteria: {
      type: [judgingCriterionSchema],
      default: [
        { name: 'Innovation & Creativity', weight: 25, description: 'Originality of the solution and problem approach.' },
        { name: 'Technical Complexity', weight: 25, description: 'Depth of algorithmic implementation and architecture.' },
        { name: 'User Interface (UI/UX)', weight: 20, description: 'Aesthetics, responsiveness, and user experience.' },
        { name: 'Functionality & Security', weight: 20, description: 'Robustness, bug-free execution, and security locks.' },
        { name: 'Documentation & Presentation', weight: 10, description: 'Clarity of README and demo pitch video.' },
      ],
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    assignedJudges: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    status: {
      type: String,
      enum: ['Upcoming', 'Registration Open', 'Registration Closed', 'Ongoing', 'Completed'],
      default: 'Registration Open',
    },
  },
  {
    timestamps: true,
  }
);

const Hackathon = mongoose.model('Hackathon', hackathonSchema);
export default Hackathon;
