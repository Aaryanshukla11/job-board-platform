import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const JobDetails = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const [resume, setResume] = useState('');
    const [isApplying, setIsApplying] = useState(false);
    const [applied, setApplied] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await api.get(`/jobs/${id}`);
                setJob(res.data.data);
            } catch (err) {
                console.log(err);
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const handleApply = async (e) => {
        e.preventDefault();
        setIsApplying(true);
        setError('');
        try {
            await api.post(`/jobs/${id}/applications`, { resume });
            setApplied(true);
        } catch (err) {
            setError(err.response?.data?.error || 'Apply failed');
        } finally {
            setIsApplying(false);
        }
    };

    if (loading) return <div className="text-center mt-10">Loading...</div>;
    if (!job) return <div className="text-center mt-10">Job not found</div>;

    return (
        <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6 flex justify-between items-start">
                    <div>
                        <h3 className="text-2xl leading-6 font-bold text-gray-900">{job.title}</h3>
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">{job.company} • {job.location}</p>
                        <div className="mt-2 text-sm text-gray-500">
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                {job.jobType}
                            </span>
                            <span className="ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                ${job.salary.toLocaleString()}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
                    <h4 className="text-md font-bold text-gray-900 mb-2">Job Description</h4>
                    <div className="text-sm text-gray-900 whitespace-pre-wrap">
                        {job.description}
                    </div>
                </div>

                {/* Application Section */}
                <div className="bg-gray-50 px-4 py-5 sm:p-6">
                    {user ? (
                        user.role === 'user' ? (
                            !applied ? (
                                <form onSubmit={handleApply} className="mt-5">
                                    <label htmlFor="resume" className="block text-sm font-medium text-gray-700">Resume Link / Cover Letter</label>
                                    <div className="mt-1 flex rounded-md shadow-sm">
                                        <input
                                            type="text"
                                            name="resume"
                                            id="resume"
                                            className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border-gray-300 border"
                                            placeholder="https://linkedin.com/in/me or generic text"
                                            value={resume}
                                            onChange={(e) => setResume(e.target.value)}
                                            required
                                        />
                                    </div>
                                    {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
                                    <button
                                        type="submit"
                                        disabled={isApplying}
                                        className="mt-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none disabled:opacity-50"
                                    >
                                        {isApplying ? 'Applying...' : 'Apply Now'}
                                    </button>
                                </form>
                            ) : (
                                <div className="mt-4 bg-green-50 border-l-4 border-green-400 p-4">
                                    <div className="flex">
                                        <div className="ml-3">
                                            <p className="text-sm text-green-700">
                                                You have successfully applied for this position!
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )
                        ) : (
                            <div className="text-sm text-gray-500 italic">Employers/Admins cannot apply.</div>
                        )
                    ) : (
                        <div className="mt-4">
                            <button
                                onClick={() => navigate('/login')}
                                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                            >
                                Login to Apply
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default JobDetails;
