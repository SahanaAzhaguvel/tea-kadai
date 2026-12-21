import ReviewCard from "../components/ReviewCard";
import FeedbackForm from "../components/FeedbackForm";
import "../styles/Review.css";

const topReviews = [
    {
        name: "Ramesh",
        rating: 5,
        comment: "I stop here every morning on my way to work. The tea is hot, strong, and full of ginger. It tastes just like the chai my grandmother made. One cup and I feel fresh for the whole day.",
    },
    {
        name: "Priya",
        rating: 5,
        comment: "The smell of the tea is so good, you can feel it from far away. The cardamom and tulsi make it very special. The price is also very fair. I always bring my family here on Sundays.",
    },
    {
        name: "Arun",
        rating: 4,
        comment: "I bought a packet of leaves to take home, and it was still fresh after many weeks. The taste is clean and natural, with no bitter aftertaste. Friendly service every time.",
    },
];


function Review() {
    return (
        <div className="review-page">
            <h1>What People Say</h1>

            <div className="review-grid">
                {topReviews.map((r, index) => (
                    <ReviewCard key={index} name={r.name} rating={r.rating} comment={r.comment} />
                ))}
            </div>

            <FeedbackForm />
        </div>
    );
}

export default Review;