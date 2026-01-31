import { Student } from "../model/student.model.js";
Student.sync({ force: true });
export const getAllStudents = async (req, res, next) => {
    try {
        const student = await Student.findAll();
        res.status(200).json(student);
    }
    catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
export const getOneStudent = async (req, res, next) => {
    try {
    }
    catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
export const addStudent = async (req, res, next) => {
    try {
        const { full_name, phone_number, profession, parent_name, parent_number, image_url } = req.body;
        await Student.create({ full_name, phone_number, profession, parent_name, parent_number, image_url });
        res.status(201).json({
            message: "created"
        });
    }
    catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
export const UpdateStudent = async (req, res, next) => {
    try {
    }
    catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
export const deleteStudent = async (req, res, next) => {
    try {
    }
    catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
//# sourceMappingURL=student.controller.js.map