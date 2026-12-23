
import mongoose from "mongoose";

// Define the Student Schema
const studentSchema = new mongoose.Schema(
    {
        // Student name
        name: {
            type: String,
            required: true,
            trim: true,
        },

        // Student email
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        // Student roll number
        rollNumber: {
            type: String,
            required: true,
            unique: true,
        },

        // Student branch
        branch: {
            type: String,
            default: "CSE",
        },
    },
    {
        // Automatically create createdAt and updatedAt fields
        timestamps: true,
    }
);

// Create the Student Model
const Student = mongoose.model("Student", studentSchema);

// Export the model
export default Student;
