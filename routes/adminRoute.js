import express from "express";
import mongoose from "mongoose";
import Admin from "../model/Admin.js";

const router = express.Router();

//validate MongoDB ID
function validateAdminID(req, res, next) {
    if(!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid Admin ID"
        });
    }
    next();
}

//Post -create Admin
router.post("/",async(req, res, next) => {
    try{
        const { name, email, password } = req.body;
        const admin = await Admin.create({
            name,
            email,
            password
        });
        res.status(201).json({
            message: "Admin created successfully",
            admin: {
                _id: admin._id,
                name: admin.name,
                email: admin.email
            }
        });
    }catch (error) {
        next(error);
    }
});

//GET - Get All admins
router.get("/", async (req, res, next) => {
    try{
        const admins = await Admin.find().select("-password");

        res.status(200).json(admins);

    }catch (error) {
        next(error);
    }
});

//GET - GET admins by ID
router.get("/:id", validateAdminID, async (req, res, next) => {
    try {
        const admin = await Admin.findById(req.params.id)
        .select("-password");

        if(!admin) {
            return res.status(404).json({
                message: "Admin not found"
            });
        }
        res.status(200).json(admin);
    } catch (error) {
        next(error);
    }
});

//PUT - Update Admin
router.put("/:id", validateAdminID, async (req, res, next) => {
    try{
        const { name,email,password } = req.body;
        const update = {};
        if (name !== undefined) update.name = name;
        if (email !== undefined) update.email = email;
        if (password !== undefined) update.password = password

        if(Object.keys(update).length === 0) {
            return res.status(400).json({
                message:"No fields provided for update"     
            });
       }
       const admin = await Admin.findByIdAndUpdate(
        req.params.id,
        updates,
        {
            new: true,
            runValidators: true
        }
       ).select("-password");

       if(!admin){
        return res.status(404).json({
            message: "Admin not  found"
        });
       }
       res.Status(200).json({
        message: "Admin update successfully",
        admin
       });

    }catch (error) {
        next(error);
    }
});

export default router;