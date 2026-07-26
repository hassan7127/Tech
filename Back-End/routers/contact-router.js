const express = require('express');
const router = express.Router();
const contactcontroller = require('../controllers/contact-controller');

router.route('/contact').post(contactcontroller.contactForm);
router.route('/talkform').post(contactcontroller.talkForm);


module.exports = router;