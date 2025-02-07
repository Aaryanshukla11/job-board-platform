import { useState, useEffect } from 'react';
import api from '../services/api';

const EmployerDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [createData, setCreateData] = useState({
        title: '', description: '', company: '', location: '', jobType: 'Full-time', salary: '', requirements: ''
    });
    const [applications, setApplications] = useState({}); // Map jobId -> applications array
    const [viewingApps, setViewingApps] = useState(null); // jobId currently viewing apps for

    const fetchMyJobs = async () => {
        try {
            const res = await api.get('/jobs/myjobs');
            setJobs(res.data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyJobs();
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const payload = { ...createData, requirements: createData.requirements.split(',').map(s => s.trim()) };
            await api.post('/jobs', payload);
            setShowForm(false);
            fetchMyJobs();
            setCreateData({ title: '', description: '', company: '', location: '', jobType: 'Full-time', salary: '', requirements: '' });
        } catch (err) {
            alert(err.response?.data?.error || 'Failed to create job');
        }
    };

    const handleViewApps = async (jobId) => {
        if (viewingApps === jobId) {
            setViewingApps(null);
            return;
        }
        try {
            const res = await api.get(`/jobs/${jobId}/applications`);
            setApplications(prev => ({ ...prev, [jobId]: res.data.data }));
            setViewingApps(jobId);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (jobId) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await api.delete(`/jobs/${jobId}`);
            setJobs(jobs.filter(j => j._id !== jobId));
        } catch (err) {
            alert('Delete failed');
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Employer Dashboard</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                >
                    {showForm ? 'Cancel' : 'Post New Job'}
                </button>
            </div>

            {showForm && (
                <div className="bg-white p-6 rounded-lg shadow mb-8">
                    <h3 className="text-lg font-medium mb-4">Post a New Job</h3>
                    <form onSubmit={handleCreate} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <input className="border p-2 rounded" placeholder="Job Title" value={createData.title} onChange={e => setCreateData({ ...createData, title: e.target.value })} required />
                        <input className="border p-2 rounded" placeholder="Company Name" value={createData.company} onChange={e => setCreateData({ ...createData, company: e.target.value })} required />
                        <input className="border p-2 rounded" placeholder="Location" value={createData.location} onChange={e => setCreateData({ ...createData, location: e.target.value })} required />
                        <select className="border p-2 rounded" value={createData.jobType} onChange={e => setCreateData({ ...createData, jobType: e.target.value })}>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Contract">Contract</option>
                            <option value="Internship">Internship</option>
                        </select>
                        <input type="number" className="border p-2 rounded" placeholder="Salary" value={createData.salary} onChange={e => setCreateData({ ...createData, salary: e.target.value })} required />
                        <input className="border p-2 rounded" placeholder="Requirements (comma separated)" value={createData.requirements} onChange={e => setCreateData({ ...createData, requirements: e.target.value })} required />
                        <textarea className="border p-2 rounded md:col-span-2" placeholder="Description" rows="4" value={createData.description} onChange={e => setCreateData({ ...createData, description: e.target.value })} required></textarea>
                        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 md:col-span-2">Submit Job</button>
                    </form>
                </div>
            )}

            {loading ? <div>Loading...</div> : (
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                    <ul className="divide-y divide-gray-200">
                        {jobs.map(job => (
                            <li key={job._id} className="p-4">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h3 className="text-lg font-medium text-indigo-600 cursor-pointer">{job.title}</h3>
                                        <p className="text-gray-500 text-sm">Posted on {new Date(job.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button onClick={() => handleViewApps(job._id)} className="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
                                            {viewingApps === job._id ? 'Hide Applicants' : 'View Applicants'}
                                        </button>
                                        <button onClick={() => handleDelete(job._id)} className="text-red-600 hover:text-red-900 text-sm font-medium">Delete</button>
                                    </div>
                                </div>

                                {viewingApps === job._id && (
                                    <div className="mt-4 bg-gray-50 p-4 rounded-md">
                                        <h4 className="font-semibold text-sm mb-2">Applicants:</h4>
                                        {applications[job._id]?.length > 0 ? (
                                            <ul className="space-y-2">
                                                {applications[job._id].map(app => (
                                                    <li key={app._id} className="border-b last:border-0 pb-2">
                                                        <p className="text-sm font-medium">{app.applicant.name} ({app.applicant.email})</p>
                                                        <p className="text-xs text-gray-500">Skills: {app.applicant.skills?.join(', ') || 'N/A'}</p>
                                                        <a href={app.resume} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline">View Resume</a>
                                                        <span className="text-xs text-gray-400 ml-2">Status: {app.status}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : <p className="text-sm text-gray-500">No applicants yet.</p>}
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                    {jobs.length === 0 && <div className="p-4 text-center text-gray-500">You haven't posted any jobs yet.</div>}
                </div>
            )}
        </div>
    );
};

export default EmployerDashboard;
