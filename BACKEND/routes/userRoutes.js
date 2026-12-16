const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();
const db = require("../database/db");

// Register user
router.post("/users/register", async (req, res) => {
    const {
        first_name,
        last_name,
        email,
        password,
        gender,
        nationality,
        university_name,
        passport_number
    } = req.body;

    if (!first_name || !last_name || !email || !password) {
        return res.status(400).json({
            message: "First name, last name, email and password are required"
        });
    }

    try {
        const passwordHash = await bcrypt.hash(password, 12);

        const sql = `
            INSERT INTO users
            (first_name, last_name, email, password_hash, gender, nationality, university_name, passport_number)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                first_name,
                last_name,
                email,
                passwordHash,
                gender || null,
                nationality || null,
                university_name || null,
                passport_number || null
            ],
            (error, result) => {
                if (error) {
                    if (error.code === "ER_DUP_ENTRY") {
                        return res.status(409).json({ message: "Email already registered" });
                    }

                    console.error("User registration failed:", error.message);
                    return res.status(500).json({ message: "Unable to register user" });
                }

                res.status(201).json({
                    message: "User registered successfully",
                    user_id: result.insertId
                });
            }
        );
    } catch (error) {
        console.error("Password hashing failed:", error.message);
        res.status(500).json({ message: "Unable to register user" });
    }
});

// Login using email and password
router.post("/users/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    db.query(
        "SELECT user_id, first_name, last_name, email, password_hash FROM users WHERE email = ?",
        [email],
        async (error, results) => {
            if (error) {
                console.error("Login query failed:", error.message);
                return res.status(500).json({ message: "Unable to login" });
            }

            if (results.length === 0) {
                return res.status(401).json({ message: "Invalid email or password" });
            }

            const user = results[0];

            try {
                const passwordMatches = await bcrypt.compare(password, user.password_hash);

                if (!passwordMatches) {
                    return res.status(401).json({ message: "Invalid email or password" });
                }

                delete user.password_hash;

                res.json({
                    message: "Login successful",
                    user
                });
            } catch (compareError) {
                console.error("Password verification failed:", compareError.message);
                res.status(500).json({ message: "Unable to login" });
            }
        }
    );
});

module.exports = router;
