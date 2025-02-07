import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
    return (
        <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-300">
            <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 border-l-4 border-indigo-500 pl-3">
                        {job.title}
                    </h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${job.jobType === 'Full-time' ? 'bg-green-100 text-green-800' :
                            job.jobType === 'Part-time' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                        {job.jobType}
                    </span>
                </div>
                <div className="mt-2 max-w-xl text-sm text-gray-500">
                    <p className="truncate">{job.company}</p>
                    <p className="text-gray-400 text-xs mt-1">{job.location}</p>
                </div>
                <div className="mt-4">
                    <p className="text-sm text-gray-500 line-clamp-3">
                        {job.description}
                    </p>
                </div>
                <div className="mt-5 flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-900">${job.salary.toLocaleString()} / year</span>
                    <Link
                        to={`/jobs/${job._id}`}
                        className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default JobCard;
