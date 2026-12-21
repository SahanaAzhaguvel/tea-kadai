import "../styles/AboutUs.css";

function AboutUs(){
    return(
        <div className="about-page">
            <h2>About US</h2>
            
            <img
                src="https://images.pexels.com/photos/2321839/pexels-photo-2321839.jpeg?auto=compress&w=1260&h=750&dpr=1"
                alt="Tea leaves being harvested"
                className="about-img"
            />

            <section className="about-section">
                <h2>How we cultivate</h2>
                <p>
                   Our tea plants come from healthy mother plants on our own farm. We grow them
in rich, loamy soil on gentle hill slopes, where the air is cool and the rain
is steady. The best season for picking is spring, when the new leaves are soft
and sweet. Our workers pick by hand, taking only the top two leaves and the
bud. This keeps the tea fresh and full of flavor. 
                </p>
            </section>

            <section className="about-section">
                <h2>How we preserve</h2>
                <p>
                    After picking, we spread the leaves in a cool, shaded place to dry slowly.
Then we dry them in gentle heat until they are crisp. We never use harsh
chemicals. The dry leaves go into clean, airtight tins and jars, away from
sun and damp. This keeps the smell and taste fresh until they reach your cup.
                </p>
            </section>

            <section className="about-section">
                <h2>How we use it</h2>
                <p>
                    At our stall, we boil fresh water with milk and strong tea leaves. We add
ginger, cardamom, and a little sugar, and sometimes tulsi or black pepper
on cold days. We let it simmer slowly so the flavors come out well. Then we
pour it hot into your cup. Every cup is made fresh, just the way you like it.
                </p>
            </section>


        </div>
    );
}

export default AboutUs;