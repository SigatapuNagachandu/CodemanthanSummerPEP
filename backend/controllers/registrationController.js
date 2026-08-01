import Registration from '../models/Registration.js';
import Hackathon from '../models/Hackathon.js';

// @desc    Register for a hackathon
// @route   POST /api/registrations
// @access  Private (Participant, Organizer, Admin)
export const registerForHackathon = async (req, res, next) => {
  try {
    const { hackathonId, teamId } = req.body;

    const hackathon = await Hackathon.findById(hackathonId);
    if (!hackathon) {
      return res.status(404).json({ success: false, message: 'Hackathon not found.' });
    }

    if (hackathon.status === 'Registration Closed' || hackathon.status === 'Completed') {
      return res.status(400).json({ success: false, message: 'Registrations are currently closed for this hackathon.' });
    }

    const exists = await Registration.findOne({ hackathon: hackathonId, participant: req.user._id });
    if (exists) {
      return res.status(400).json({ success: false, message: 'You have already registered for this hackathon.' });
    }

    const reg = await Registration.create({
      hackathon: hackathonId,
      participant: req.user._id,
      team: teamId || null,
      status: 'Approved', // Auto-approved by default for smooth demo testing
    });

    const populatedReg = await Registration.findById(reg._id)
      .populate('hackathon', 'title theme startDate endDate prizePool status')
      .populate('participant', 'name email avatar')
      .populate('team', 'name inviteCode');

    res.status(201).json({
      success: true,
      message: 'Registered for Hackathon successfully! Authorization granted.',
      data: populatedReg,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get my registrations
// @route   GET /api/registrations/my
// @access  Private
export const getMyRegistrations = async (req, res, next) => {
  try {
    const regs = await Registration.find({ participant: req.user._id })
      .populate('hackathon', 'title theme startDate endDate prizePool status bannerImage')
      .populate('team', 'name inviteCode')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: regs.length,
      data: regs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get registrations by hackathon ID
// @route   GET /api/registrations/hackathon/:hackathonId
// @access  Private (Organizer, Admin)
export const getHackathonRegistrations = async (req, res, next) => {
  try {
    const regs = await Registration.find({ hackathon: req.params.hackathonId })
      .populate('participant', 'name email avatar skills github linkedin bio')
      .populate('team', 'name inviteCode')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: regs.length,
      data: regs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update registration status (Approve/Reject)
// @route   PUT /api/registrations/:id/status
// @access  Private (Organizer, Admin)
export const updateRegistrationStatus = async (req, res, next) => {
  try {
    const { status } = req.body; // 'Approved' | 'Rejected'
    const reg = await Registration.findById(req.params.id).populate('hackathon');

    if (!reg) {
      return res.status(404).json({ success: false, message: 'Registration record not found.' });
    }

    if (reg.hackathon.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to modify registration statuses.' });
    }

    reg.status = status;
    await reg.save();

    res.json({
      success: true,
      message: `Registration marked as ${status}.`,
      data: reg,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel my registration
// @route   DELETE /api/registrations/:id
// @access  Private
export const cancelRegistration = async (req, res, next) => {
  try {
    const reg = await Registration.findById(req.params.id);

    if (!reg) {
      return res.status(404).json({ success: false, message: 'Registration record not found.' });
    }

    if (reg.participant.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this registration.' });
    }

    await reg.deleteOne();

    res.json({
      success: true,
      message: 'Registration cancelled successfully.',
    });
  } catch (error) {
    next(error);
  }
};
