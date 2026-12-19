import {useState} from "react";
import { Helmet } from "react-helmet-async";
import bakeImage from "../assets/images/bake-house-items.png";
import breakfastImage from "../assets/images/string-hoppers-and-coconut.jpg";
import teaImage from "../assets/images/tea.jpg";
import parottaImage from "../assets/images/parotta.jpg";
import beefRottiImage from "../assets/images/beef-rotti.jpg";
import rollsImage from "../assets/images/rolls-and-cutlet-corner.jpg";
import pittuImage from "../assets/images/pittu.jpg";
import appamImage from "../assets/images/appam.jpg";
import breadImage from "../assets/images/bread.jpg";


const dishes=[
 ["Appam","Breakfast",appamImage,"A soft centre with thin, crisp edges. Try it warm with curry."],
 ["Bakery selection","Bakery",bakeImage,"Ask which buns, cakes and savoury patties are on the counter today."],
 ["Rolls & cutlets","Short eats",rollsImage,"Crisp, savoury bites to go with an afternoon tea."],
 ["String hoppers","Breakfast",breakfastImage,"Delicate nests of steamed rice noodles. Ask about today’s curry."],
 ["Parotta","Breakfast",parottaImage,"Soft layers of flatbread to tear and dip in curry."],
 ["Beef rotti","Short eats",beefRottiImage,"A folded rotti with a savoury beef filling."],
 ["Pittu","Breakfast",pittuImage,"Steamed flour and coconut with a light, crumbly texture."],
 ["Fresh bread","Bakery",breadImage,"Baked daily for your breakfast table or evening tea."],
 ["Tea & drinks","Drinks",teaImage,"Choose plain tea, milk tea, coffee or a cool drink."]
];

export function Dishes({featured=false}){
 const [filter,set]=useState("All");
 const items=featured?dishes.slice(0,3):dishes.filter(d=>filter==="All"||d[1]===filter);
 return <>
   {!featured&&<div className="filters">{["All",...new Set(dishes.map(d=>d[1]))].map(f=>
     <button key={f} aria-pressed={filter===f} onClick={()=>set(f)}>{f}</button>)}</div>}
   <div className="grid">{items.map(([name,category,img,description])=>
     <article key={name}><img loading="lazy" src={img} alt={name}/><small>{category}</small>
       <h3>{name}</h3><p>{description}</p>
       <a aria-label={"Ask about "+name+" on WhatsApp"} href={"https://wa.me/94757181903?text="+encodeURIComponent("Hi Himas, could you confirm availability and prices for "+name+" today?")}>Ask on WhatsApp ↗</a>
     </article>)}</div>
 </>
}

function Menu() {
  return (
    <div className="wrap page">
      <Helmet>
        <title>Menu | Himas Hotel & Bake House</title>
        <meta
          name="description"
          content="View the menu of Himas Hotel & Bake House in Palamunai including bakery items, breakfast, tea, snacks, and short eats."
        />
      </Helmet>

      <div className="page-banner">
        <h1>Our Menu</h1>
        <p>Choose a category, then ask us on WhatsApp for today’s prices and availability.</p>
      </div>

      <Dishes/>
    </div>
  );
}
export default Menu;
