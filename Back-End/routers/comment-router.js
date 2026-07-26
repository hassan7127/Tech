const express = require('express');
const router = express.Router();
const commentForm = require('../controllers/comments-controller');

router.route('/comment').post(commentForm)

module.exports = router;