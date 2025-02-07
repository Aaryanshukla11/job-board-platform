import { useState, useEffect } from 'react';
import api from '../services/api';
import JobCard from '../components/JobCard';

const Home = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        jobType: '',
        location: ''
    });

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const { search, jobType, location } = filters;
            let query = '/jobs?';
            if (search) query += `search=${search}&`;
            if (jobType) query += `jobType=${jobType}&`;
            if (location) query += `location=${location}&`;

            const res = await api.get(query);
            setJobs(res.data.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs();
    };

    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Search Header */}
                <div className="bg-white rounded-lg shadow p-6 mb-8">
                    <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="col-span-2">
                            <label htmlFor="search" className="sr-only">Search</label>
                            <input
                                type="text"
                                name="search"
                                id="search"
                                className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                                placeholder="Search by title, company, or keywords"
                                value={filters.search}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <select
                                name="jobType"
                                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border"
                                value={filters.jobType}
                                onChange={handleChange}
                            >
                                <option value="">All Types</option>
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Contract">Contract</option>
                                <option value="Internship">Internship</option>
                            </select>
                        </div>
                        <div>
                            <button
                                type="submit"
                                className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            >
                                Search Jobs
                            </button>
                        </div>
                    </form>
                </div>

                {/* Job List */}
                {loading ? (
                    <div className="flex justify-center mt-10">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {jobs.map(job => (
                            <JobCard key={job._id} job={job} />
                        ))}
                    </div>
                )}

                {!loading && jobs.length === 0 && (
                    <div className="text-center mt-10 text-gray-500">
                        No jobs found. Try adjusting your search filters.
                    </div>
                )}

            </div>
        </div>
    );
};

export default Home;
