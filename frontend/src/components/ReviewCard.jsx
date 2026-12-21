import "./ReviewCard.css";

function ReviewCard({ name, comment, rating }) {
    return (
        <div className="review-card">
            <div className="review-stars">
                {"★".repeat(rating)}{"☆".repeat(5 - rating)}
            </div>
            <p className="review-comment">"{comment}"</p>
            <p className="review-name">— {name}</p>
        </div>
    );
}

export default ReviewCard;