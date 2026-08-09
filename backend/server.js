const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("Database Connected");
    }
});

app.post("/bookings", (req, res) => {

    const {
        passenger_name,
        source,
        destination,
        travel_date,
        seat_type
    } = req.body;

    db.query(
        `INSERT INTO bookings
    (passenger_name,source,destination,travel_date,seat_type)
    VALUES(?,?,?,?,?)`,
        [
            passenger_name,
            source,
            destination,
            travel_date,
            seat_type
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Booked"
            });
        }
    );
});

app.get("/bookings", (req, res) => {

    db.query(
        "SELECT * FROM bookings ORDER BY id DESC",
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );
});

app.put("/bookings/:id", (req, res) => {
    const bookingId = req.params.id;

    // Only cancel if booking exists, is currently Booked, and travel_date is today or in the future
    db.query(
        "UPDATE bookings SET status='Cancelled' WHERE id=? AND (status IS NULL OR status = 'Booked') AND (travel_date IS NULL OR travel_date >= CURDATE())",
        [bookingId],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            if (result.affectedRows === 0) {
                return res.status(400).json({
                    message: "Cannot cancel. Booking is either invalid, already cancelled, or completed."
                });
            }

            res.json({
                message: "Cancelled"
            });
        }
    );
});

app.get("/history", (req, res) => {

    db.query(
        `SELECT *
     FROM bookings
     WHERE travel_date < CURDATE()`,
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );
});

app.listen(5000, () => {
    console.log(
        "Server running on port 5000"
    );
});