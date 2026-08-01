import Hackathon from '../models/Hackathon.js';
import User from '../models/User.js';

// @desc    Get all hackathons with filters and search
// @route   GET /api/hackathons
// @access  Public
export const getHackathons = async (req, res, next) => {
  try {
    const { search, mode, status, theme, organizer, limit } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { theme: { $regex: search, $options: 'i' } },
      ];
    }

    if (mode && mode !== 'All') query.mode = mode;
    if (status && status !== 'All') query.status = status;
    if (theme && theme !== 'All') query.theme = theme;
    if (organizer) query.organizer = organizer;

    let hackathonsQuery = Hackathon.find(query)
      .populate('organizer', 'name email avatar')
      .populate('assignedJudges', 'name email avatar')
      .sort({ createdAt: -1 });

    if (limit) {
      hackathonsQuery = hackathonsQuery.limit(Number(limit));
    }

    const hackathons = await hackathonsQuery;

    res.json({
      success: true,
      count: hackathons.length,
      data: hackathons,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single hackathon by ID
// @route   GET /api/hackathons/:id
// @access  Public
export const getHackathonById = async (req, res, next) => {
  try {
    const hackathon = await Hackathon.findById(req.params.id)
      .populate('organizer', 'name email avatar bio')
      .populate('assignedJudges', 'name email avatar skills');

    if (!hackathon) {
      return res.status(404).json({ success: false, message: 'Hackathon event not found.' });
    }

    res.json({
      success: true,
      data: hackathon,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new hackathon
// @route   POST /api/hackathons
// @access  Private (Organizer, Admin)
export const createHackathon = async (req, res, next) => {
  try {
    req.body.organizer = req.user._id;

    const hackathon = await Hackathon.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Hackathon created successfully and initialized in Sandbox Hub!',
      data: hackathon,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update hackathon details
// @route   PUT /api/hackathons/:id
// @access  Private (Organizer who owns it, Admin)
export const updateHackathon = async (req, res, next) => {
  try {
    let hackathon = await Hackathon.findById(req.params.id);

    if (!hackathon) {
      return res.status(404).json({ success: false, message: 'Hackathon not found.' });
    }

    // Check if user is organizer or admin
    if (hackathon.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to modify this hackathon event.' });
    }

    hackathon = await Hackathon.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('organizer', 'name email').populate('assignedJudges', 'name email');

    res.json({
      success: true,
      message: 'Hackathon configuration updated successfully.',
      data: hackathon,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete hackathon
// @route   DELETE /api/hackathons/:id
// @access  Private (Organizer who owns it, Admin)
export const deleteHackathon = async (req, res, next) => {
  try {
    const hackathon = await Hackathon.findById(req.params.id);

    if (!hackathon) {
      return res.status(404).json({ success: false, message: 'Hackathon not found.' });
    }

    if (hackathon.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this hackathon.' });
    }

    await hackathon.deleteOne();

    res.json({
      success: true,
      message: 'Hackathon deleted from CodeManthan registry.',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Assign judges to hackathon
// @route   PUT /api/hackathons/:id/judges
// @access  Private (Organizer, Admin)
export const assignJudges = async (req, res, next) => {
  try {
    const { judgeIds } = req.body; // Array of user IDs
    let hackathon = await Hackathon.findById(req.params.id);

    if (!hackathon) {
      return res.status(404).json({ success: false, message: 'Hackathon not found.' });
    }

    if (hackathon.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to assign judges.' });
    }

    hackathon.assignedJudges = judgeIds;
    await hackathon.save();

    const updatedHackathon = await Hackathon.findById(req.params.id)
      .populate('organizer', 'name email')
      .populate('assignedJudges', 'name email avatar skills');

    res.json({
      success: true,
      message: 'Proctors and Judges assigned successfully!',
      data: updatedHackathon,
    });
  } catch (error) {
    next(error);
  }
};
