const express = require('express');
const {
    applyForJob,
    getJobApplications,
    getMyApplications
} = require('../controllers/applicationController');

const router = express.Router({ mergeParams: true });

const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router
    .route('/')
    .get(authorize('employer', 'admin'), getJobApplications)
    .post(authorize('user'), applyForJob);

router.route('/me').get(getMyApplications);

module.exports = router;
