import {useState} from "react";
import {Link} from "react-router-dom";
import breakfast from "../assets/images/string-hoppers-and-coconut.jpg";
import bread from "../assets/images/bread.jpg";
import tea from "../assets/images/tea.jpg";

const slides=[[breakfast,"String hoppers & coconut"],[bread,"Fresh bread"],[tea,"Tea time"]];
export default function Hero(){
  const [i,set]=useState(0);
  return <section className="hero">
    <img src={slides[i][0]} alt={slides[i][1]}/>
    <div className="wrap intro">
      <small>Palamunai · Sri Lanka</small>
      <h1>Himas Hotel<br/><em>& Bake House</em></h1>
      <p>Start early with string hoppers and curry. Come back for warm bread, crispy rolls and a cup of milk tea.</p>
      <Link className="btn gold" to="/menu">Explore menu →</Link>
      <Link className="visit" to="/contact">Find us ↗</Link>
      <div className="slides"><span aria-live="polite">0{i+1}　/　03　 ·　 {slides[i][1]}</span>
        <button aria-label="Previous photo" onClick={()=>set((i+2)%3)}>←</button>
        <button aria-label="Next photo" onClick={()=>set((i+1)%3)}>→</button>
      </div>
    </div>
  </section>
}
