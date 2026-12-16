const express = require("express");
const router = express.Router();
const db = require("../database/db");

// Create booking
router.post("/bookings", (req, res) => {
    const {
        user_id,
        property_id,
        check_in,
        check_out,
        roommate_option,
        roommate_count
    } = req.body;

    if (!user_id || !property_id || !check_in || !check_out) {
        return res.status(400).json({
            message: "User, property, check-in and check-out are required"
        });
    }

    if (new Date(check_out) <= new Date(check_in)) {
        return res.status(400).json({
            message: "Check-out date must be after check-in date"
        });
    }

    const sql = `
        INSERT INTO bookings
        (user_id, property_id, check_in, check_out, roommate_option, roommate_count)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            user_id,
            property_id,
            check_in,
            check_out,
            roommate_option || "solo",
            roommate_count || 0
        ],
        (error, result) => {
            if (error) {
                console.error("Booking insert failed:", error.message);
                return res.status(500).json({
                    message: "Unable to create booking"
                });
            }

            res.status(201).json({
                message: "Booking created successfully",
                booking_id: result.insertId
            });
        }
    );
});

// Get bookings for one user
router.get("/bookings/user/:user_id", (req, res) => {
    const userId = Number(req.params.user_id);

    const sql = `
        SELECT 
            b.booking_id,
            b.check_in,
            b.check_out,
            b.roommate_option,
            b.roommate_count,
            b.booking_status,
            p.property_name,
            p.location,
            p.city,
            p.price,
            p.images_url
        FROM bookings b
        JOIN properties p ON b.property_id = p.property_id
        WHERE b.user_id = ?
        ORDER BY b.created_at DESC
    `;

    db.query(sql, [userId], (error, results) => {
        if (error) {
            return res.status(500).json({
                message: "Unable to load bookings"
            });
        }

        res.json(results);
    });
});

module.exports = router;