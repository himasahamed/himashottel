import {NavLink, Link, useLocation} from "react-router-dom";
import {useEffect} from "react";
import logo from "../assets/images/logo.jpg";

export default function Navbar(){
  const {pathname}=useLocation();
  useEffect(()=>{window.scrollTo(0,0)},[pathname]);
  return <header><div className="wrap bar">
    <Link to="/" className="brand"><img src={logo} alt=""/> <span>Himas<small>Hotel & Bake House</small></span></Link>
    <nav>{[["/","Home"],["/menu","Menu"],["/about","About us"],["/contact","Contact"]].map(([url,label])=>
      <NavLink key={url} to={url}>{label}</NavLink>)}</nav>
    <a className="btn" href="https://wa.me/94757181903">WhatsApp ↗</a>
  </div></header>
}
