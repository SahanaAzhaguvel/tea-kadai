import { useState } from "react";
import { submitFeedback } from "../services/feedbackService";
import "./FeedbackForm.css";

function FeedbackForm() {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [rating, setRating] = useState(5);
    const [submitting, setSubmitting] = useState(false);
    const [status, setStatus] = useState(""); // success or error message

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("");
        setSubmitting(true);

        try {
            await submitFeedback({ name, message, rating });
            setStatus("Thank you for your feedback!");
            setName("");
            setMessage("");
            setRating(5);
        } catch (err) {
            setStatus("Could not send feedback. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="feedback-form">
            <h3>Leave your feedback</h3>

            <input
                type="text"
                placeholder="Your name (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <textarea
                placeholder="Tell us what you think..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                required
            />

            <label>
                Rating
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                    {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>{n} ★</option>
                    ))}
                </select>
            </label>

            {status && <p className="feedback-status">{status}</p>}

            <button type="submit" disabled={submitting}>
                {submitting ? "Sending..." : "Submit"}
            </button>
        </form>
    );
}

export default FeedbackForm;