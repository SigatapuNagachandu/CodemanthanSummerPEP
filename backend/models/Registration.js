import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema(
  {
    hackathon: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hackathon',
      required: true,
    },
    participant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      default: null,
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected', 'Cancelled'],
      default: 'Approved', // Auto-approve by default for instant gratification in demo testing, organizer can reject if needed!
    },
  },
  {
    timestamps: true,
  }
);

// A user can only register once for a specific hackathon
registrationSchema.index({ hackathon: 1, participant: 1 }, { unique: true });

const Registration = mongoose.model('Registration', registrationSchema);
export default Registration;
