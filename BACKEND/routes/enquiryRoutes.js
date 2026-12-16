const express = require("express");
const router = express.Router();
const db = require("../database/db");

// Create enquiry/contact message
router.post("/enquiries", (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            message: "Name, email and message are required"
        });
    }

    const sql = `
    INSERT INTO enquiries
    (name, email, subject, message)
    VALUES (?, ?, ?, ?)
`;

    db.query(
    sql,
    [
        name,
        email,
        subject || null,
        message
    ],
        (error, result) => {
            if (error) {
                console.error("Enquiry insert failed:", error.message);
                return res.status(500).json({
                    message: "Unable to submit enquiry"
                });
            }

            res.status(201).json({
                message: "Enquiry submitted successfully",
                enquiry_id: result.insertId
            });
        }
    );
});

// Optional: get all enquiries
router.get("/enquiries", (req, res) => {
    db.query(
        "SELECT * FROM enquiries ORDER BY created_at DESC",
        (error, results) => {
            if (error) {
                return res.status(500).json({
                    message: "Unable to load enquiries"
                });
            }

            res.json(results);
        }
    );
});

module.exports = router;