const Comment = require('../models/comments-model');

const commentForm = async (req,res)=>{
    try {
    const response = req.body;
    await Comment.create(response);
    return res.status(200).json({message:'Comment send successfully'}); 
    } catch (error) {
        return res.status(500).json({message:'Comment not send.'});
    }
}

module.exports = commentForm;
