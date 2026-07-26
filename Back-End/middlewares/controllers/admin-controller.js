const Contact = require('../models/contact-model');
const Comment = require('../models/comments-model');
const User = require('../models/user-model');

// ================= GET ALL CONTACT =================
const getAllContact = async (req, res) => {
    try {
        const contacts = await Contact.find({type: "contact"});

        if (!contacts || contacts.length === 0) {
            return res.status(404).json({ message: "No Contact Found." });
        }

        return res.status(200).json({ contacts });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

// ================= GET ALL COMMENTS =================
const getAllComments = async (req, res) => {
    try {
        const comments = await Comment.find();

        if (!comments || comments.length === 0) {
            return res.status(404).json({ message: "No comment found." });
        }

        return res.status(200).json({ comments });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

// ================= GET ALL USERS =================
const getAllUser = async (req, res) => {
    try {
        const users = await User.find();

        if (!users || users.length === 0) {
            return res.status(404).json({ message: "No Users Found" });
        }

        return res.status(200).json({ users });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

// ================= DELETE CONTACT =================
const deleteContactById = async (req, res) => {
    try {
        const id = req.params.id;

        const deleted = await Contact.findOneAndDelete({
            _id: id,
            type: "contact"
        });

        if (!deleted) {
            return res.status(404).json({ message: "Contact not found" });
        }

        return res.status(200).json({ message: "Contact deleted successfully" });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};
// ================= DELETE COMMENT =================
const deleteCommentsById = async (req, res) => {
    try {
        const id = req.params.id;

        const deleted = await Comment.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json({ message: "Comment not found" });
        }

        return res.status(200).json({ message: "Comment deleted successfully" });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};



// ================= GET ALL TALK FORM =================
const getAllTalk = async (req, res) => {
    try {
        const talks = await Contact.find({ type: "talk" });

        return res.status(200).json({ talks });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};


const deleteTalkById = async (req, res) => {
    try {
        const id = req.params.id;

        const deleted = await Contact.findOneAndDelete({
            _id: id,
            type: "talk" // 👈 ensures only talk is deleted
        });

        if (!deleted) {
            return res.status(404).json({ message: "Talk not found" });
        }

        return res.status(200).json({ message: "Talk deleted successfully" });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};



module.exports = {
    getAllContact,
    getAllUser,
    getAllComments,
    deleteContactById,
    deleteCommentsById,
    getAllTalk,
    deleteTalkById
};