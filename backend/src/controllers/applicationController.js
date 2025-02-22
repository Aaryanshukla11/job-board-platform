const ErrorResponse = require('../utils/errorResponse');
const Application = require('../models/Application');
const Job = require('../models/Job');

// @desc      Apply for a job
// @route     POST /api/applications/:jobId
// @access    Private (User)
exports.applyForJob = async (req, res, next) => {
    try {
        req.body.job = req.params.jobId;
        req.body.applicant = req.user.id;

        const job = await Job.findById(req.params.jobId);

        if (!job) {
            return next(
                new ErrorResponse(`No job with the id of ${req.params.jobId}`, 404)
            );
        }

        // Check if user is employer (employers can't apply?)
        // Usually job seekers apply. But logic allows any user role except maybe checks.
        // If I put role check 'user' only:
        if (req.user.role !== 'user') {
            return next(new ErrorResponse(`Role ${req.user.role} cannot apply for jobs`, 400));
        }

        // Check for existing application
        const existingApplication = await Application.findOne({
            job: req.params.jobId,
            applicant: req.user.id
        });

        if (existingApplication) {
            return next(
                new ErrorResponse(
                    `User ${req.user.id} has already applied to job ${req.params.jobId}`,
                    400
                )
            );
        }

        const application = await Application.create(req.body);

        // Add application processing logic here if needed

        res.status(201).json({
            success: true,
            data: application
        });
    } catch (err) {
        next(err);
    }
};

// @desc      Get applications for a job (Employer only)
// @route     GET /api/jobs/:jobId/applications
// @access    Private (Employer)
exports.getJobApplications = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.jobId);

        if (!job) {
            return next(new ErrorResponse(`Job not found`, 404));
        }

        // Check rights
        if (job.employer.toString() !== req.user.id && req.user.role !== 'admin') {
            return next(new ErrorResponse(`Not authorized`, 401));
        }

        const applications = await Application.find({ job: req.params.jobId }).populate('applicant', 'name email location skills');

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });

    } catch (err) {
        next(err);
    }
}

// @desc      Get my applications (Seeker)
// @route     GET /api/applications/me
// @access    Private (User)
exports.getMyApplications = async (req, res, next) => {
    try {
        const applications = await Application.find({ applicant: req.user.id }).populate({
            path: 'job',
            select: 'title company location'
        });

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });
    } catch (err) {
        next(err);
    }
}
