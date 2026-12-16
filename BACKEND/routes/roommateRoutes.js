const express = require("express");
const router = express.Router();
const db = require("../database/db");

// Save or update roommate preference
router.post("/roommate-preference", (req, res) => {
    const {
        user_id,
        preferred_gender,
        smoking_preference,
        sleep_schedule,
        cleanliness_level,
        budget_range,
        preferred_location
    } = req.body;

    if (!user_id) {
        return res.status(400).json({
            message: "User ID is required"
        });
    }

    const sql = `
        INSERT INTO roommate_preference
        (user_id, preferred_gender, smoking_preference, sleep_schedule, cleanliness_level, budget_range, preferred_location)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
            preferred_gender = VALUES(preferred_gender),
            smoking_preference = VALUES(smoking_preference),
            sleep_schedule = VALUES(sleep_schedule),
            cleanliness_level = VALUES(cleanliness_level),
            budget_range = VALUES(budget_range),
            preferred_location = VALUES(preferred_location)
    `;

    db.query(
        sql,
        [
            user_id,
            preferred_gender || null,
            smoking_preference || null,
            sleep_schedule || null,
            cleanliness_level || null,
            budget_range || null,
            preferred_location || null
        ],
        (error, result) => {
            if (error) {
                return res.status(500).json({
                    message: "Unable to save roommate preference"
                });
            }

            res.status(201).json({
                message: "Roommate preference saved successfully"
            });
        }
    );
});

module.exports = router;