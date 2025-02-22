const express = require('express');
const {
    getJobs,
    getJob,
    createJob,
    updateJob,
    deleteJob,
    getMyJobs
} = require('../controllers/jobController');

// Include other resource routers
const applicationRouter = require('./applicationRoutes');

const router = express.Router();

// Re-route into other resource routers
// e.g. /jobs/:jobId/applications
router.use('/:jobId/applications', applicationRouter);

const { protect, authorize } = require('../middleware/authMiddleware');

router
    .route('/')
    .get(getJobs)
    .post(protect, authorize('employer', 'admin'), createJob);

router.get('/myjobs', protect, authorize('employer'), getMyJobs);

router
    .route('/:id')
    .get(getJob)
    .put(protect, authorize('employer', 'admin'), updateJob)
    .delete(protect, authorize('employer', 'admin'), deleteJob);

module.exports = router;
