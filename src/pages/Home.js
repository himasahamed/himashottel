import { Helmet } from "react-helmet-async";
import Hero from "../components/Hero";
import {Link} from "react-router-dom";
import {Dishes} from "./Menu";

function Home() {
  return (
    <div>
      <Helmet>
        <title>Himas Hotel & Bake House | Bakery, Breakfast and Tea in Palamunai</title>
        <meta
          name="description"
          content="Himas Hotel & Bake House in Palamunai offers fresh bakery items, breakfast, tea, short eats, and friendly service every day."
        />
      </Helmet>

      <Hero />

      <div className="strip"><div className="wrap bar">
        <strong>Open daily · 3:30 am – 10:00 pm</strong>
        <a href="https://maps.app.goo.gl/PNoFutmzRjkXdjSq9">96A Main Street, Palamunai-3 ↗</a>
        <a href="tel:+94672255339">Call 067 225 5339</a>
      </div></div>
      <section className="wrap page">
        <small>From our kitchen</small>
        <div className="bar"><h2>What to try</h2><Link to="/menu">Full menu →</Link></div>
        <Dishes featured/>
      </section>
    </div>
  );
}
export default Home;
