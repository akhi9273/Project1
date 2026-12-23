
import { useActionState } from "react";
import SubmitButton from "./SubmitButton";

// Initial form state
const initialState = {
    error: "",
};

// Student Form component
function StudentForm({ initialData, onSubmit }) {

    // Handle form submission
    const submitAction = async (prevState, formData) => {
        try {
            // Collect student details
            const studentData = {
                name: formData.get("name"),
                email: formData.get("email"),
                rollNumber: formData.get("rollNumber"),
                branch: formData.get("branch"),
            };

            // Call parent component's submit function
            await onSubmit(studentData);

            return { error: "" };

        } catch (error) {
            return { error: error.message };
        }
    };

    // Manage form state and submission
    const [state, formAction] = useActionState(
        submitAction,
        initialState
    );

    // Common input styling
    const inputClass =
        "mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

    return (
        <form action={formAction} className="space-y-5">

            {/* Display error message */}
            {state.error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {state.error}
                </p>
            )}

            {/* Student Name */}
            <div>
                <label
                    htmlFor="name"
                    className="font-medium text-slate-700"
                >
                    Student Name
                </label>

                <input
                    id="name"
                    className={inputClass}
                    type="text"
                    name="name"
                    defaultValue={initialData?.name || ""}
                    placeholder="Enter student name"
                    required
                />
            </div>

            {/* Email Address */}
            <div>
                <label
                    htmlFor="email"
                    className="font-medium text-slate-700"
                >
                    Email Address
                </label>

                <input
                    id="email"
                    className={inputClass}
                    type="email"
                    name="email"
                    defaultValue={initialData?.email || ""}
                    placeholder="Enter email"
                    required
                />
            </div>

            {/* Roll Number */}
            <div>
                <label
                    htmlFor="rollNumber"
                    className="font-medium text-slate-700"
                >
                    Roll Number
                </label>

                <input
                    id="rollNumber"
                    className={inputClass}
                    type="text"
                    name="rollNumber"
                    defaultValue={initialData?.rollNumber || ""}
                    placeholder="Enter roll number"
                    required
                />
            </div>

            {/* Branch Selection */}
            <div>
                <label
                    htmlFor="branch"
                    className="font-medium text-slate-700"
                >
                    Branch
                </label>

                <select
                    id="branch"
                    className={inputClass}
                    name="branch"
                    defaultValue={initialData?.branch || "CSE"}
                >
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="ECE">ECE</option>
                    <option value="ME">ME</option>
                </select>
            </div>

            {/* Submit Button */}
            <SubmitButton
                label={initialData ? "Update Student" : "Add Student"}
            />

        </form>
    );
}

export default StudentForm;
