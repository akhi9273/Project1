
import { useNavigate, Link } from "react-router";

import StudentForm from "../components/StudentForm";
import { createStudent } from "../services/student.service";

// Add Student component
function AddStudent() {

    // Navigation hook
    const navigate = useNavigate();

    // Handle form submission
    const handleSubmit = async (studentData) => {

        // Save student data to backend
        await createStudent(studentData);

        // Navigate to Students page
        navigate("/students");
    };

    return (
        <div className="mx-auto max-w-2xl">

            {/* Page Header */}
            <div className="mb-6">

                {/* Back Button */}
                <Link
                    to="/students"
                    className="text-sm text-blue-600"
                >
                    ← Back to Students
                </Link>

                {/* Page Title */}
                <h1 className="mt-4 text-2xl font-bold text-slate-800">
                    Add New Student
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Enter student information below.
                </p>

            </div>

            {/* Student Form */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                <StudentForm onSubmit={handleSubmit} />

            </div>

        </div>
    );
}

export default AddStudent;
