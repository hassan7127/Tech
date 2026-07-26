const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin-controller');
const authMiddleware = require("../middlewares/auth-middleware");
const adminMiddleware = require("../middlewares/admin-middleware");

// Admin-only routes
router.get('/contacts', authMiddleware, adminMiddleware, adminController.getAllContact);
router.delete('/contacts/delete/:id', authMiddleware, adminMiddleware, adminController.deleteContactById);

router.get('/comments', authMiddleware, adminMiddleware, adminController.getAllComments);
router.delete('/comments/delete/:id', authMiddleware, adminMiddleware, adminController.deleteCommentsById);

router.get('/user', authMiddleware, adminMiddleware, adminController.getAllUser);


router.get('/talkform', authMiddleware, adminMiddleware, adminController.getAllTalk);
router.delete('/talkform/delete/:id', authMiddleware, adminMiddleware, adminController.deleteTalkById);

module.exports = router;