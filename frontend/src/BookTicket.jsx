import { useState } from "react";
import axios from "axios";

function BookTicket() {
    const [form, setForm] = useState({
        passenger_name: "",
        source: "",
        destination: "",
        travel_date: "",
        seat_type: ""
    });

    const [statusMessage, setStatusMessage] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatusMessage(null);

        try {
            await axios.post(
                "http://localhost:5000/bookings",
                form
            );

            setStatusMessage({
                type: "success",
                text: "Ticket successfully booked."
            });

            setForm({
                passenger_name: "",
                source: "",
                destination: "",
                travel_date: "",
                seat_type: ""
            });
        } catch (error) {
            console.error(error);
            setStatusMessage({
                type: "error",
                text: "Failed to book ticket. Please try again."
            });
        } finally {
            setLoading(false);
        }
    };

    const today = new Date().toISOString().split("T")[0];

    return (
        <div className="container">
            <div className="page-title">
                <span>Book Ticket</span>
                <span className="title-badge">Reservation Form</span>
            </div>

            <div className="form-card">
                {statusMessage && (
                    <div className={`toast-notification ${statusMessage.type === "success" ? "toast-success" : "toast-error"}`}>
                        {statusMessage.text}
                    </div>
                )}

                <form onSubmit={submitHandler}>
                    <div className="form-group">
                        <label className="form-label">Passenger Name</label>
                        <input
                            type="text"
                            name="passenger_name"
                            placeholder="Enter passenger name"
                            value={form.passenger_name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="route-grid">
                        <div className="form-group">
                            <label className="form-label">Source</label>
                            <input
                                type="text"
                                name="source"
                                placeholder="Enter departure city"
                                value={form.source}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Destination</label>
                            <input
                                type="text"
                                name="destination"
                                placeholder="Enter arrival city"
                                value={form.destination}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="route-grid">
                        <div className="form-group">
                            <label className="form-label">Travel Date</label>
                            <input
                                type="date"
                                name="travel_date"
                                value={form.travel_date}
                                onChange={handleChange}
                                min={today}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Seat Class</label>
                            <select
                                name="seat_type"
                                value={form.seat_type}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Seat Class</option>
                                <option value="Sleeper">Sleeper</option>
                                <option value="AC">AC</option>
                                <option value="Business">Business</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="btn-submit" disabled={loading}>
                        {loading ? "Processing..." : "Book Ticket"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default BookTicket;