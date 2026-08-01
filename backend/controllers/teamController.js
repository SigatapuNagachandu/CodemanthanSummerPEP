import Team from '../models/Team.js';
import Hackathon from '../models/Hackathon.js';
import User from '../models/User.js';

// @desc    Create a new team for a hackathon
// @route   POST /api/teams
// @access  Private (Participant, Organizer, Admin)
export const createTeam = async (req, res, next) => {
  try {
    const { name, hackathonId } = req.body;

    const hackathon = await Hackathon.findById(hackathonId);
    if (!hackathon) {
      return res.status(404).json({ success: false, message: 'Hackathon not found.' });
    }

    const teamExists = await Team.findOne({ hackathon: hackathonId, name });
    if (teamExists) {
      return res.status(400).json({ success: false, message: 'A team with this name already exists in this hackathon.' });
    }

    const team = await Team.create({
      name,
      hackathon: hackathonId,
      leader: req.user._id,
      members: [req.user._id],
    });

    const populatedTeam = await Team.findById(team._id)
      .populate('leader', 'name email avatar')
      .populate('members', 'name email avatar skills');

    res.status(201).json({
      success: true,
      message: 'Team created successfully!',
      data: populatedTeam,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get my teams
// @route   GET /api/teams/my
// @access  Private
export const getMyTeams = async (req, res, next) => {
  try {
    const teams = await Team.find({ members: req.user._id })
      .populate('hackathon', 'title theme status startDate endDate')
      .populate('leader', 'name email avatar')
      .populate('members', 'name email avatar skills');

    res.json({
      success: true,
      count: teams.length,
      data: teams,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get teams by hackathon ID
// @route   GET /api/teams/hackathon/:hackathonId
// @access  Public
export const getTeamsByHackathon = async (req, res, next) => {
  try {
    const teams = await Team.find({ hackathon: req.params.hackathonId })
      .populate('leader', 'name email avatar')
      .populate('members', 'name email avatar skills');

    res.json({
      success: true,
      count: teams.length,
      data: teams,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Join team via invite code
// @route   POST /api/teams/join
// @access  Private
export const joinTeam = async (req, res, next) => {
  try {
    const { inviteCode } = req.body;

    const team = await Team.findOne({ inviteCode: inviteCode.toUpperCase() });
    if (!team) {
      return res.status(404).json({ success: false, message: 'Invalid team invite code.' });
    }

    if (team.members.includes(req.user._id)) {
      return res.status(400).json({ success: false, message: 'You are already a member of this team.' });
    }

    const hackathon = await Hackathon.findById(team.hackathon);
    if (team.members.length >= (hackathon?.maxTeamSize || 4)) {
      return res.status(400).json({ success: false, message: 'This team has reached the maximum allowed team size.' });
    }

    team.members.push(req.user._id);
    await team.save();

    const updatedTeam = await Team.findById(team._id)
      .populate('hackathon', 'title theme')
      .populate('leader', 'name email avatar')
      .populate('members', 'name email avatar skills');

    res.json({
      success: true,
      message: `Joined team ${team.name} successfully!`,
      data: updatedTeam,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove member from team
// @route   PUT /api/teams/:id/remove
// @access  Private (Team Leader)
export const removeMember = async (req, res, next) => {
  try {
    const { userId } = req.body;
    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({ success: false, message: 'Team not found.' });
    }

    if (team.leader.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Only team leader can remove members.' });
    }

    if (userId === team.leader.toString()) {
      return res.status(400).json({ success: false, message: 'Leader cannot remove themselves. Transfer leadership or delete team.' });
    }

    team.members = team.members.filter((m) => m.toString() !== userId);
    await team.save();

    const updatedTeam = await Team.findById(req.params.id)
      .populate('leader', 'name email avatar')
      .populate('members', 'name email avatar skills');

    res.json({
      success: true,
      message: 'Member removed from team.',
      data: updatedTeam,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete team
// @route   DELETE /api/teams/:id
// @access  Private (Team Leader, Admin)
export const deleteTeam = async (req, res, next) => {
  try {
    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({ success: false, message: 'Team not found.' });
    }

    if (team.leader.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Only team leader can delete this team.' });
    }

    await team.deleteOne();

    res.json({
      success: true,
      message: 'Team disbanded successfully.',
    });
  } catch (error) {
    next(error);
  }
};
