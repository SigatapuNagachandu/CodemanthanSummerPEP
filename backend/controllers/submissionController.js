import Submission from '../models/Submission.js';
import Hackathon from '../models/Hackathon.js';
import Team from '../models/Team.js';

// @desc    Submit a project
// @route   POST /api/submissions
// @access  Private (Participant, Organizer, Admin)
export const createSubmission = async (req, res, next) => {
  try {
    const { hackathonId, teamId, projectName, problemStatement, solution, description, githubRepo, liveDemoUrl, techStack, presentationPdf, demoVideoLink } = req.body;

    const hackathon = await Hackathon.findById(hackathonId);
    if (!hackathon) {
      return res.status(404).json({ success: false, message: 'Hackathon not found.' });
    }

    const team = await Team.findById(teamId);
    if (!team) {
      return res.status(404).json({ success: false, message: 'Team not found.' });
    }

    if (!team.members.includes(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Only team members can submit projects for this team.' });
    }

    const existingSub = await Submission.findOne({ hackathon: hackathonId, team: teamId });
    if (existingSub) {
      return res.status(400).json({ success: false, message: 'Your team has already submitted a project for this hackathon. You can edit your existing submission.' });
    }

    const sub = await Submission.create({
      projectName,
      problemStatement,
      solution,
      description,
      githubRepo,
      liveDemoUrl: liveDemoUrl || '',
      techStack: techStack ? (Array.isArray(techStack) ? techStack : techStack.split(',').map((s) => s.trim())) : [],
      presentationPdf: presentationPdf || '',
      demoVideoLink: demoVideoLink || '',
      team: teamId,
      hackathon: hackathonId,
      submittedBy: req.user._id,
      status: 'Under Review',
    });

    const populatedSub = await Submission.findById(sub._id)
      .populate('team', 'name leader members')
      .populate('submittedBy', 'name email avatar')
      .populate('hackathon', 'title theme');

    res.status(201).json({
      success: true,
      message: 'Project submitted successfully to CodeManthan Auditing Engine!',
      data: populatedSub,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get submissions by hackathon ID (for Leaderboard, Judges, Organizers)
// @route   GET /api/submissions/hackathon/:hackathonId
// @access  Public
export const getSubmissionsByHackathon = async (req, res, next) => {
  try {
    const subs = await Submission.find({ hackathon: req.params.hackathonId })
      .populate('team', 'name leader members')
      .populate('submittedBy', 'name email avatar')
      .sort({ averageScore: -1, createdAt: -1 });

    res.json({
      success: true,
      count: subs.length,
      data: subs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single submission by ID
// @route   GET /api/submissions/:id
// @access  Public
export const getSubmissionById = async (req, res, next) => {
  try {
    const sub = await Submission.findById(req.params.id)
      .populate('team', 'name leader members')
      .populate('submittedBy', 'name email avatar bio github')
      .populate('hackathon', 'title theme judgingCriteria');

    if (!sub) {
      return res.status(404).json({ success: false, message: 'Project submission not found.' });
    }

    res.json({
      success: true,
      data: sub,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update submission
// @route   PUT /api/submissions/:id
// @access  Private (Team member, Admin)
export const updateSubmission = async (req, res, next) => {
  try {
    let sub = await Submission.findById(req.params.id).populate('team');

    if (!sub) {
      return res.status(404).json({ success: false, message: 'Submission not found.' });
    }

    if (!sub.team.members.includes(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this project submission.' });
    }

    if (req.body.techStack && typeof req.body.techStack === 'string') {
      req.body.techStack = req.body.techStack.split(',').map((s) => s.trim());
    }

    sub = await Submission.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('team', 'name').populate('submittedBy', 'name email');

    res.json({
      success: true,
      message: 'Submission updated successfully.',
      data: sub,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete submission
// @route   DELETE /api/submissions/:id
// @access  Private (Team Leader, Admin)
export const deleteSubmission = async (req, res, next) => {
  try {
    const sub = await Submission.findById(req.params.id).populate('team');

    if (!sub) {
      return res.status(404).json({ success: false, message: 'Submission not found.' });
    }

    if (sub.team.leader.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Only team leader can delete this project submission.' });
    }

    await sub.deleteOne();

    res.json({
      success: true,
      message: 'Submission deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
