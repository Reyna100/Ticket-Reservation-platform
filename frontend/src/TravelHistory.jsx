import { useEffect, useState } from "react";
import axios from "axios";

function TravelHistory() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get("http://localhost:5000/history")
            .then((res) => {
                setHistory(res.data);
            })
            .catch((err) => {
                console.error("Failed to load history:", err);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    return (
        <div className="container">
            <div className="page-title">
                <span>Travel History</span>
                <span className="title-badge">{history.length} Trips</span>
            </div>

            {loading ? (
                <div className="empty-state">
                    <div className="empty-text">Loading travel history...</div>
                </div>
            ) : history.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-text">No past travel history available</div>
                    <p style={{ marginTop: '6px', fontSize: '0.88rem' }}>Completed journeys will appear here automatically.</p>
                </div>
            ) : (
                <div className="ticket-list">
                    {history.map((item) => (
                        <div className="card" key={item.id}>
                            <div className="ticket-header">
                                <div className="ticket-route">
                                    <span>{item.source}</span>
                                    <span className="route-arrow">&rarr;</span>
                                    <span>{item.destination}</span>
                                </div>
                                <span className="status-pill status-completed">
                                    Completed
                                </span>
                            </div>

                            <div className="ticket-details-grid">
                                <div className="detail-item">
                                    <span className="detail-label">Passenger</span>
                                    <span className="detail-value">{item.passenger_name}</span>
                                </div>

                                <div className="detail-item">
                                    <span className="detail-label">Date</span>
                                    <span className="detail-value">{item.travel_date?.split("T")[0]}</span>
                                </div>

                                {item.seat_type && (
                                    <div className="detail-item">
                                        <span className="detail-label">Seat Class</span>
                                        <span className="detail-value">{item.seat_type}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default TravelHistory;