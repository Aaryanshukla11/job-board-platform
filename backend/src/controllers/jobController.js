const ErrorResponse = require('../utils/errorResponse');
const Job = require('../models/Job');

// @desc      Get all jobs
// @route     GET /api/jobs
// @access    Public
exports.getJobs = async (req, res, next) => {
    try {
        let query;

        // Copy req.query
        const reqQuery = { ...req.query };

        // Fields to exclude
        const removeFields = ['select', 'sort', 'page', 'limit', 'search'];

        // Loop over removeFields and delete them from reqQuery
        removeFields.forEach(param => delete reqQuery[param]);

        // Create query string
        let queryStr = JSON.stringify(reqQuery);

        // Create operators ($gt, $gte, etc)
        queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

        // Finding resource
        let dbQuery = JSON.parse(queryStr);

        // Search functionality
        if (req.query.search) {
            dbQuery = {
                ...dbQuery,
                $or: [
                    { title: { $regex: req.query.search, $options: 'i' } },
                    { description: { $regex: req.query.search, $options: 'i' } },
                    { company: { $regex: req.query.search, $options: 'i' } },
                    { location: { $regex: req.query.search, $options: 'i' } }
                ]
            };
        }

        query = Job.find(dbQuery).populate('employer', 'name companyName');

        // Select Fields
        if (req.query.select) {
            const fields = req.query.select.split(',').join(' ');
            query = query.select(fields);
        }

        // Sort
        if (req.query.sort) {
            const sortBy = req.query.sort.split(',').join(' ');
            query = query.sort(sortBy);
        } else {
            query = query.sort('-createdAt');
        }

        // Pagination
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;
        const total = await Job.countDocuments(dbQuery);

        query = query.skip(startIndex).limit(limit);

        // Executing query
        const jobs = await query;

        // Pagination result
        const pagination = {};

        if (endIndex < total) {
            pagination.next = {
                page: page + 1,
                limit
            };
        }

        if (startIndex > 0) {
            pagination.prev = {
                page: page - 1,
                limit
            };
        }

        res.status(200).json({
            success: true,
            count: jobs.length,
            pagination,
            data: jobs
        });
    } catch (err) {
        next(err);
    }
};

// @desc      Get single job
// @route     GET /api/jobs/:id
// @access    Public
exports.getJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id).populate('employer', 'name companyName');

        if (!job) {
            return next(
                new ErrorResponse(`Job not found with id of ${req.params.id}`, 404)
            );
        }

        res.status(200).json({
            success: true,
            data: job
        });
    } catch (err) {
        next(err);
    }
};

// @desc      Create new job
// @route     POST /api/jobs
// @access    Private (Employer)
exports.createJob = async (req, res, next) => {
    try {
        // Add user to req.body based on auth middleware
        req.body.employer = req.user.id;

        // Check for published job
        // If user is not an admin, they can only add jobs if they are an employer
        if (req.user.role !== 'employer' && req.user.role !== 'admin') {
            return next(
                new ErrorResponse(
                    `The user with ID ${req.user.id} has no right to publish a job`,
                    400
                )
            );
        }

        const job = await Job.create(req.body);

        res.status(201).json({
            success: true,
            data: job
        });
    } catch (err) {
        next(err);
    }
};

// @desc      Update job
// @route     PUT /api/jobs/:id
// @access    Private (Employer/Admin)
exports.updateJob = async (req, res, next) => {
    try {
        let job = await Job.findById(req.params.id);

        if (!job) {
            return next(
                new ErrorResponse(`Job not found with id of ${req.params.id}`, 404)
            );
        }

        // Make sure user is job owner
        if (job.employer.toString() !== req.user.id && req.user.role !== 'admin') {
            return next(
                new ErrorResponse(
                    `User ${req.user.id} is not authorized to update this job`,
                    401
                )
            );
        }

        job = await Job.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: job
        });
    } catch (err) {
        next(err);
    }
};

// @desc      Delete job
// @route     DELETE /api/jobs/:id
// @access    Private (Employer/Admin)
exports.deleteJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return next(
                new ErrorResponse(`Job not found with id of ${req.params.id}`, 404)
            );
        }

        // Make sure user is job owner
        if (job.employer.toString() !== req.user.id && req.user.role !== 'admin') {
            return next(
                new ErrorResponse(
                    `User ${req.user.id} is not authorized to delete this job`,
                    401
                )
            );
        }

        await job.deleteOne();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (err) {
        next(err);
    }
};

// @desc      Get jobs for logged in employer
// @route     GET /api/jobs/myjobs
// @access    Private (Employer)
exports.getMyJobs = async (req, res, next) => {
    try {
        const jobs = await Job.find({ employer: req.user.id });

        res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });
    } catch (err) {
        next(err);
    }
}
