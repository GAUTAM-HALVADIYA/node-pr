import userModel from "../models/userModel.js";

const createUser = async (req, res) => {
    try {
        let user = await userModel.create(req.body);
        res.json(user);
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

const showUsers =  async (req, res) => {
    try {
        let user = await userModel.find();
        res.json(user);
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

const showUser = async (req, res) => {
    try {
        let user = await userModel.findById(req.params.id);
        res.json(user);
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

const updateUser = async (req, res) => {
    try {
        console.log(req.body);
        let user = await userModel.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });
        res.json(user);
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

const deleteUser = async (req, res) => {
    try {
        const user = await userModel.findByIdAndDelete(req.params.id);
        res.json(user);
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

export {createUser, showUser, showUsers, updateUser, deleteUser}