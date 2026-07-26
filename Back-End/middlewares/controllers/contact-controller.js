const Contact = require('../models/contact-model');

const contactForm = async (req, res) => {
    try {
        const { username, email, message } = req.body;

        const response = {
            username,
            email,
            message,
            type: "contact"
        };

        await Contact.create(response);

        return res.status(200).json({ message: "Form submitted successfully." });
    } catch (error) {
        return res.status(500).json({ message: "Form not submitted" });
    }
};

const talkForm = async (req, res) => {
    try {
        const { username, email, phone, subject, message } = req.body;

        const response = {
            username,
            email,
            phone,
            subject,
            message,
            type: "talk"
        };

        await Contact.create(response);

        return res.status(200).json({ message: "Talk form submitted successfully." });
    } catch (error) {
        return res.status(500).json({ message: "Talk form not submitted successfully." });
    }
};

module.exports = { contactForm, talkForm };