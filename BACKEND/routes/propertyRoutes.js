const express = require("express");
const router = express.Router();
const db = require("../database/db");

// Get all properties
router.get("/properties", (req, res) => {
    const sql = `
        SELECT *
        FROM properties
        ORDER BY date_added DESC
    `;

    db.query(sql, (error, results) => {
        if (error) {
            console.error("Property query failed:", error.message);
            return res.status(500).json({
                message: "Unable to load properties"
            });
        }

        res.json(results);
    });
});

// Get one property using its ID
router.get("/properties/:id", (req, res) => {
    const propertyId = Number(req.params.id);

    if (!Number.isInteger(propertyId) || propertyId < 1) {
        return res.status(400).json({
            message: "Invalid property ID"
        });
    }

    const sql = `
        SELECT *
        FROM properties
        WHERE property_id = ?
    `;

    db.query(sql, [propertyId], (error, results) => {
        if (error) {
            console.error("Property query failed:", error.message);
            return res.status(500).json({
                message: "Unable to load the property"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Property not found"
            });
        }

        res.json(results[0]);
    });
});

module.exports = router;