const {Schema,model} = require('mongoose');

const commentSchema = ({
    username:{type: String, required: true},
    email:{type: String, required: true},
    comment:{type: String, required: true},
    date: {
        type: Date,
        default: Date.now
    }
});

const Comment = new model("Comment", commentSchema);
module.exports = Comment;