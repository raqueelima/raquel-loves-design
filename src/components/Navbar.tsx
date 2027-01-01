import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";
const navLinks=[{label:"Sobre",href:"/#about"},{label:"Projetos",href:"/projetos"},{label:"Serviços",href:"/#services"},{label:"Processo",href:"/#process"},{label:"Contato",href:"/#contact"}];
export default function Navbar(){
 const location=useLocation();
 const [open,setOpen]=useState(false),[scrolled,setScrolled]=useState(false),[active,setActive]=useState("");
 const [light,setLight]=useState(()=>localStorage.getItem("theme")==="light");
 useEffect(()=>{document.documentElement.classList.toggle("light",light);localStorage.setItem("theme",light?"light":"dark")},[light]);
 useEffect(()=>{const fn=()=>setScrolled(window.scrollY>20);window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn)},[]);
 useEffect(()=>{setOpen(false);const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:"-15% 0px -55% 0px",threshold:0});["about","projects","services","process","contact"].forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el)});return()=>observer.disconnect()},[location.pathname]);
 useEffect(()=>{if(!open)return;const previous=document.body.style.overflow;document.body.style.overflow="hidden";const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);document.getElementById("menu-toggle")?.focus()}};window.addEventListener("keydown",onKey);return()=>{document.body.style.overflow=previous;window.removeEventListener("keydown",onKey)}},[open]);
 const isActive=(href:string)=>href==="/projetos" ? location.pathname==="/projetos":location.pathname==="/"&&active===href.split("#")[1];
 return <header className={`studio-nav ${scrolled||open ? "nav-scrolled":""}`}><nav className="nav-inner" aria-label="Navegação principal"><Link to="/" className="brand" aria-label="Página inicial"><img src={logo} alt="Logo Raquel Lima"/><span>Raquel Lima<small>Tecnologia & Soluções Digitais</small></span></Link><div className="desktop-nav">{navLinks.map(l=><Link key={l.href} to={l.href} className={isActive(l.href)?"nav-active":""} aria-current={isActive(l.href)?"location":undefined}>{l.label}</Link>)}</div><div className="nav-controls"><button className="theme-control" onClick={()=>setLight(!light)} aria-label={light?"Ativar modo escuro":"Ativar modo claro"}>{light?<Moon size={17}/>:<Sun size={17}/>}</button><a href="/#contact" className="nav-contact">Vamos conversar <ArrowUpRight size={14}/></a><button id="menu-toggle" className="mobile-menu-toggle" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open?"Fechar menu":"Abrir menu"}>{open?<X size={22}/>:<Menu size={22}/>}</button></div></nav>{open&&<div id="mobile-navigation" className="mobile-navigation">{navLinks.map((l,i)=><Link key={l.href} to={l.href} onClick={()=>setOpen(false)}><span>0{i+1}</span>{l.label}<ArrowUpRight size={24}/></Link>)}<p>FEIRA DE SANTANA, BAHIA · BRASIL</p></div>}</header>;
}
