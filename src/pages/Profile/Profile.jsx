import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getMeAsync } from "../../store/slices/authSlice";
import { fetchMyEnrollments } from "../../store/slices/enrollmentSlice";

export default function Profile() {
    const dispatch = useDispatch();
    const { user, token, loading } = useSelector((state) => state.auth);
    const { enrollments = [] } = useSelector((state) => state.enrollment || {});

    useEffect(() => {
        if (token && !user) {
            dispatch(getMeAsync());
        }
    }, [token, user, dispatch]);

    useEffect(() => {
        if (user?.role === "student") {
            dispatch(fetchMyEnrollments());
        }
    }, [user?.role, dispatch]);

    if (loading && !user) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="max-w-md mx-auto mt-10 card bg-base-100 border border-base-300 shadow">
                <div className="card-body text-center space-y-3">
                    <h2 className="card-title justify-center">Not Signed In</h2>
                    <p className="text-sm text-base-content/70">
                        Please log in to view your profile details.
                    </p>
                    <Link to="/login" className="btn btn-primary btn-sm">
                        Go to Login
                    </Link>
                </div>
            </div>
        );
    }

    const completedCourses = enrollments.filter(
        (item) => (item.progress?.percent || 0) >= 100
    ).length;

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="card bg-base-100 border border-base-300 shadow-md">
                <div className="card-body p-5 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                        <div className="avatar placeholder">
                            <div className="bg-primary text-primary-content rounded-full w-16 h-16">
                                <span className="text-2xl font-bold">
                                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                                </span>
                            </div>
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <h1 className="text-2xl font-bold break-words">
                                    {user.name}
                                </h1>
                                <span className="badge badge-primary uppercase text-xs">
                                    {user.role || "student"}
                                </span>
                            </div>
                            <p className="text-sm text-base-content/70 break-all mt-1">
                                {user.email}
                            </p>
                        </div>

                        <Link
                            to={user.role === "admin" ? "/admin" : "/student"}
                            className="btn btn-outline btn-sm"
                        >
                            Go to Dashboard
                        </Link>
                    </div>

                    <div className="divider my-4"></div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="p-3 rounded-lg bg-base-200">
                            <p className="text-xs uppercase text-base-content/60">User ID</p>
                            <p className="font-mono text-xs sm:text-sm break-all mt-1">
                                {user._id}
                            </p>
                        </div>

                        <div className="p-3 rounded-lg bg-base-200">
                            <p className="text-xs uppercase text-base-content/60">Role</p>
                            <p className="font-semibold capitalize mt-1">
                                {user.role || "student"}
                            </p>
                        </div>

                        {user.createdAt && (
                            <div className="p-3 rounded-lg bg-base-200 sm:col-span-2">
                                <p className="text-xs uppercase text-base-content/60">Member Since</p>
                                <p className="font-medium mt-1">
                                    {new Date(user.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {user.role === "student" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="stat bg-base-100 border border-base-300 rounded-box shadow-sm">
                        <div className="stat-title">Enrolled Courses</div>
                        <div className="stat-value text-primary">{enrollments.length}</div>
                    </div>

                    <div className="stat bg-base-100 border border-base-300 rounded-box shadow-sm">
                        <div className="stat-title">Completed Courses</div>
                        <div className="stat-value text-success">{completedCourses}</div>
                    </div>
                </div>
            )}
        </div>
    );
}