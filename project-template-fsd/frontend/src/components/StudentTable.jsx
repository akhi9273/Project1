
import { Link } from "react-router";
import { Pencil, Trash2 } from "lucide-react";

// Student Table component
function StudentTable({ students, onDelete }) {

    // Check if student list is empty
    if (students.length === 0) {
        return (
            <div className="py-12 text-center text-slate-500">
                No students found.
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">

            {/* Student Details Table */}
            <table className="w-full text-left text-sm">

                {/* Table Header */}
                <thead className="bg-slate-100 text-slate-600">
                    <tr>
                        <th className="px-5 py-4">Name</th>
                        <th className="px-5 py-4">Email</th>
                        <th className="px-5 py-4">Roll Number</th>
                        <th className="px-5 py-4">Branch</th>
                        <th className="px-5 py-4">Actions</th>
                    </tr>
                </thead>

                {/* Table Body */}
                <tbody className="divide-y divide-slate-100">

                    {students.map((student) => (
                        <tr
                            key={student._id}
                            className="hover:bg-slate-50"
                        >

                            {/* Student Name */}
                            <td className="px-5 py-4 font-medium text-slate-800">
                                {student.name}
                            </td>

                            {/* Student Email */}
                            <td className="px-5 py-4 text-slate-600">
                                {student.email}
                            </td>

                            {/* Roll Number */}
                            <td className="px-5 py-4 text-slate-600">
                                {student.rollNumber}
                            </td>

                            {/* Student Branch */}
                            <td className="px-5 py-4">
                                <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                                    {student.branch}
                                </span>
                            </td>

                            {/* Action Buttons */}
                            <td className="px-5 py-4">
                                <div className="flex gap-3">

                                    {/* Edit Student */}
                                    <Link
                                        to={`/students/edit/${student._id}`}
                                        className="text-blue-600 hover:text-blue-800"
                                        title="Edit student"
                                    >
                                        <Pencil size={18} />
                                    </Link>

                                    {/* Delete Student */}
                                    <button
                                        onClick={() => onDelete(student._id)}
                                        className="text-red-500 hover:text-red-700"
                                        title="Delete student"
                                    >
                                        <Trash2 size={18} />
                                    </button>

                                </div>
                            </td>

                        </tr>
                    ))}

                </tbody>
            </table>
        </div>
    );
}

export default StudentTable;
