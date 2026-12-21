import {Link} from "react-router-dom";
import "../styles/Home.css";

function Home(){
    return(
        <div>
            <section className="home-hero">
                <div className="home-hero-content">
                    <h1>Welcome to Tea Kadai</h1>
                    <p>Freshly brewed, straight from the garden</p>

                    <Link to="/menu" className="home-hero-btn">View Menu</Link>
                </div>
            </section>

            <section className="home-about">
                <h2>Brewed with Tradition</h2>
                <p>
                     Every cup starts with hand-picked leaves, cultivated the way our
          family has done for generations. Come taste the difference.
                </p>
            </section>
        </div>
    );
}

export default Home;