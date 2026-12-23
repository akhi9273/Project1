
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

import StudentForm from "../components/StudentForm";
import {
    getStudentById,
    updateStudent
} from "../services/student.service";

// Edit Student component
function EditStudent() {

    // Get student ID from URL
    const { id } = useParams();

    // Navigation hook
    const navigate = useNavigate();

    // State variables
    const [student, setStudent] = useState(null);
    const [error, setError] = useState("");
    const [fetching, setFetching] = useState(true);

    // Fetch student details
    useEffect(() => {

        const fetchStudent = async () => {
            try {
                const data = await getStudentById(id);
                setStudent(data);

            } catch (error) {
                setError(error.message);

            } finally {
                setFetching(false);
            }
        };

        fetchStudent();

    }, [id]);

    // Handle student update
    const handleSubmit = async (studentData) => {

        // Update student in backend
        await updateStudent(id, studentData);

        // Navigate to Students page
        navigate("/students");
    };

    // Show loading message
    if (fetching) {
        return (
            <p className="p-8 text-center">
                Loading student...
            </p>
        );
    }

    // Handle student not found
    if (!student) {
        return (
            <div>
                <p className="mb-4 text-red-500">
                    {error || "Student not found"}
                </p>

                <Link
                    to="/students"
                    className="text-blue-600"
                >
                    Back to Students
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-2xl">

            {/* Back to Students */}
            <Link
                to="/students"
                className="text-sm text-blue-600"
            >
                ← Back to Students
            </Link>

            {/* Page Title */}
            <h1 className="my-5 text-2xl font-bold text-slate-800">
                Edit Student
            </h1>

            {/* Edit Student Form */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                <StudentForm
                    initialData={student}
                    onSubmit={handleSubmit}
                />

            </div>

        </div>
    );
}

export default EditStudent;
