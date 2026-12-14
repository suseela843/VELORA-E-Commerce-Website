
import "./Home.css"
import Shop from "./Shop"
function Home() {
    return (
        <>
        <section className="home-img">
            <section className="content">
                <h6 className="tag-line">NEW SEASON NEW YOU</h6>
                <h1 className="head-line">Fashion That</h1>
                <h1 className="head-line">Feels Like You</h1>
                <p >Discover the latest trends,timeless classics and eveyday essentials-all in one place</p>
                <section className="home-icons">
                    <section className="home-content">
                        <h6>Free Shipping</h6>
                        <h6> On orders above $999</h6>
                    </section>
                    <section className="home-content">
                        <h6>Secure Payments</h6>
                        <h6>100% Safe & Trusted</h6>
                    </section>
                    <section className="home-content">
                        <h6>Easy Returns</h6>
                        <h6>Hassie Free</h6>
                    </section>
                </section>
            </section>
        </section>
        <Shop/>
        </>
    )
}
export default Home
