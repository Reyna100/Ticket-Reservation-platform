import { useEffect, useState } from "react";
import axios from "axios";

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusMessage, setStatusMessage] = useState(null);

    const loadBookings = async () => {
        try {
            const res = await axios.get("http://localhost:5000/bookings");
            setBookings(res.data);
        } catch (err) {
            console.error("Failed to load bookings:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBookings();
    }, []);

    const todayStr = new Date().toISOString().split("T")[0];

    const isCanBeCancelled = (item) => {
        if (!item || item.status === "Cancelled") return false;
        
        // If date exists, check if travel date is today or in the future
        if (item.travel_date) {
            const itemDate = item.travel_date.split("T")[0];
            if (itemDate < todayStr) return false;
        }
        
        return true;
    };

    const cancelBooking = async (id) => {
        const targetBooking = bookings.find((b) => b.id === id);

        if (!targetBooking) {
            setStatusMessage({
                type: "error",
                text: "Booking record not found."
            });
            return;
        }

        if (!isCanBeCancelled(targetBooking)) {
            setStatusMessage({
                type: "error",
                text: "This booking is invalid, already cancelled, or past its travel date."
            });
            return;
        }

        try {
            await axios.put(`http://localhost:5000/bookings/${id}`);
            setStatusMessage({
                type: "success",
                text: "Booking successfully cancelled."
            });
            loadBookings();
        } catch (err) {
            console.error("Failed to cancel booking:", err);
            const errMsg = err.response?.data?.message || "Failed to cancel booking. Only valid active bookings can be cancelled.";
            setStatusMessage({
                type: "error",
                text: errMsg
            });
        }
    };

    return (
        <div className="container">
            <div className="page-title">
                <span>My Bookings</span>
                <span className="title-badge">{bookings.length} Total</span>
            </div>

            {statusMessage && (
                <div className={`toast-notification ${statusMessage.type === "success" ? "toast-success" : "toast-error"}`}>
                    {statusMessage.text}
                </div>
            )}

            {loading ? (
                <div className="empty-state">
                    <div className="empty-text">Loading bookings...</div>
                </div>
            ) : bookings.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-text">No active bookings found</div>
                    <p style={{ marginTop: '6px', fontSize: '0.88rem' }}>You can create a new reservation from the Book Ticket page.</p>
                </div>
            ) : (
                <div className="ticket-list">
                    {bookings.map((item) => {
                        const isCancelled = item.status === "Cancelled";
                        const itemDate = item.travel_date ? item.travel_date.split("T")[0] : null;
                        const isPast = itemDate && itemDate < todayStr;
                        const canCancel = isCanBeCancelled(item);

                        return (
                            <div className="card" key={item.id}>
                                <div className="ticket-header">
                                    <div className="ticket-route">
                                        <span>{item.source}</span>
                                        <span className="route-arrow">&rarr;</span>
                                        <span>{item.destination}</span>
                                    </div>
                                    <span className={`status-pill ${isCancelled ? "status-cancelled" : isPast ? "status-completed" : "status-booked"}`}>
                                        {isCancelled ? "Cancelled" : isPast ? "Past Journey" : item.status || "Booked"}
                                    </span>
                                </div>

                                <div className="ticket-details-grid">
                                    <div className="detail-item">
                                        <span className="detail-label">Passenger</span>
                                        <span className="detail-value">{item.passenger_name}</span>
                                    </div>

                                    <div className="detail-item">
                                        <span className="detail-label">Date</span>
                                        <span className="detail-value">{itemDate}</span>
                                    </div>

                                    <div className="detail-item">
                                        <span className="detail-label">Seat Class</span>
                                        <span className="detail-value">{item.seat_type}</span>
                                    </div>
                                </div>

                                {canCancel && (
                                    <button 
                                        className="btn-cancel" 
                                        onClick={() => cancelBooking(item.id)}
                                    >
                                        Cancel Booking
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default MyBookings;