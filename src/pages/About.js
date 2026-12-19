import tea from "../assets/images/tea.jpg";
import { Helmet } from "react-helmet-async";

function About() {
  return (
    <div className="wrap page">
      <Helmet>
        <title>About Us | Himas Hotel & Bake House</title>
        <meta
          name="description"
          content="Learn about Himas Hotel & Bake House, a local bakery and breakfast shop in Palamunai serving fresh food, tea, and short eats."
        />
      </Helmet>

      <div className="page-banner">
        <h1>About Us</h1>
        <p>
          A local place in Palamunai where customers enjoy fresh bakery items,
          breakfast, tea, and tasty short eats every day.
        </p>
      </div>

      <img className="wide" src={tea} alt="Tea at Himas"/> 
      <div className="about-grid">
        <div className="about-card">
          <h3>Who We Are</h3>
          <p>
            Himas Hotel and Bake House is a local food business serving fresh and
            delicious food for families, workers, and daily customers in Palamunai.
          </p>
        </div>

        <div className="about-card">
          <h3>What We Serve</h3>
          <p>
            We offer bakery products, breakfast, tea, short eats, and other tasty
            foods prepared to suit our customers’ daily needs.
          </p>
        </div>

        <div className="about-card">
          <h3>Planning a visit?</h3>
          <p>
            Open daily from 3:30 am to 10 pm. Call <a href="tel:+94672255339">067 225 5339</a> to check what’s fresh
            before you stop by.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;