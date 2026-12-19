import {Link} from "react-router-dom";
export default function Footer(){
 return <footer><div className="wrap bar">
 <Link to="/" className="brand">Himas Hotel & Bake House</Link>
 <Link to="/contact">96A Main Street, Palamunai-3 ↗</Link>
 <a href="tel:+94672255339">067 225 5339</a>
 <a href="https://wa.me/94757181903">WhatsApp ↗</a>
 </div></footer>
}
