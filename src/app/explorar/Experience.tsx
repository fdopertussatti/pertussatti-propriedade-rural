"use client";
import {useState,useRef,useEffect} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowLeft,ArrowUpRight,ArrowDown,ChevronLeft,ChevronRight,Maximize2,X,MapPin,Camera,Phone,MessageCircle,Check,LayoutGrid} from "lucide-react";
import {getPhoto} from "@/app/lib/property-media";
import {propertyChapters,type PropertyChapter} from "@/app/lib/property-content";
import {explorerHero,explorerGallery} from "@/app/lib/property-layout";
import {SITE_CONFIG} from "@/app/lib/constants";
import "../linea.css";
import "./explorer.css";
const wa="https://wa.me/"+SITE_CONFIG.whatsapp+"?text="+encodeURIComponent("Olá! Conheci a propriedade Linha Formosa e gostaria de receber mais informações e agendar uma visita.");
type View={ids:string[];index:number};
function Photo({id,priority=false,contain=false}:{id:string;priority?:boolean;contain?:boolean}){const p=getPhoto(id);return <Image src={p.src} alt={p.alt} fill priority={priority} sizes="(max-width: 800px) 100vw, (max-width: 1400px) 55vw, 900px" style={{objectFit:contain?"contain":"cover"}}/>}
function Chapter({chapter:c,number,open}:{chapter:PropertyChapter;number:number;open:(v:View)=>void}){
 const [index,setIndex]=useState(0);
 const step=(d:number)=>setIndex(i=>(i+d+c.images.length)%c.images.length);
 return <article className="lx-chapter" id={c.id}>
  <div className="lx-section-title"><span className="lx-index">{String(number).padStart(2,"0")} / {c.tag}</span><h2>{c.headline}</h2><p>{c.intro}</p></div>
  <div className="lx-chapter-grid">
   <div className="lx-photo-area">
    <div className="lx-photo"><Photo id={c.images[index]}/><button className="lx-photo-open lf-glass" aria-label="Ampliar fotografia" onClick={()=>open({ids:c.images,index})}><Maximize2 size={19}/></button><div className="lx-photo-caption"><span>{getPhoto(c.images[index]).title}</span><span>{index+1}/{c.images.length}</span></div>{c.images.length>1&&<><button className="lx-prev lf-glass" aria-label="Fotografia anterior" onClick={()=>step(-1)}><ChevronLeft size={22}/></button><button className="lx-next lf-glass" aria-label="Próxima fotografia" onClick={()=>step(1)}><ChevronRight size={22}/></button></>}</div>
    {c.images.length>1&&<div className="lx-perspective-links" aria-label="Outras perspectivas">{c.images.map((id,i)=><button key={id} aria-pressed={index===i} onClick={()=>setIndex(i)}><small>{String(i+1).padStart(2,"0")}</small>{getPhoto(id).title}</button>)}</div>}
   </div>
   <div className="lx-facts">{c.facts.map(([v,l])=><div key={l}><strong>{v}</strong><span>{l}</span></div>)}</div>
  </div>
  <div className="lx-detail-grid">{c.details.map(([title,body])=><section key={title}><h3>{title}</h3><p>{body}</p></section>)}</div>
  {c.id==="localizacao"&&<div className="lx-map"><iframe title="Mapa regional de Coronel Martins" src="https://maps.google.com/maps?q=Coronel+Martins+Santa+Catarina&t=&z=12&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><p>Mapa do município, não indica as divisas do imóvel. <a className="lf-text-link" href="https://www.google.com/maps/search/?api=1&query=Coronel+Martins+Santa+Catarina" target="_blank" rel="noreferrer">Abrir mapa <ArrowUpRight size={15}/></a></p></div>}
 </article>
}
export default function Experience(){
 const [hero,setHero]=useState(0),[active,setActive]=useState("panorama"),[view,setView]=useState<View|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const heroIds=explorerHero;
 const nav=[{id:"panorama",tag:"Visão geral"},...propertyChapters.map(c=>({id:c.id,tag:c.tag})),{id:"galeria",tag:"Galeria"},{id:"contato",tag:"Contato"}];
 function open(v:View){setView(v);dialog.current?.showModal()}
 function step(d:number){setView(v=>v?{...v,index:(v.index+d+v.ids.length)%v.ids.length}:v)}
 useEffect(()=>{if(!("IntersectionObserver" in window))return;const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)setActive(e.target.id)},{rootMargin:"-20% 0px -55% 0px",threshold:0});document.querySelectorAll(".lx-observe, .lx-chapter").forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);
 return <div className="lf lx">
 <header className="lf-top"><div className="lf-top-inner"><Link href="/venda" className="lf-brand"><span className="lf-mark"><ArrowLeft size={20}/></span><span>Linha Formosa<small>EXPLORE A PROPRIEDADE</small></span></Link><a className="lf-pill lf-blue lf-small" href={wa} target="_blank" rel="noreferrer">Agendar visita <ArrowUpRight size={15}/></a></div></header>
 <nav className="lx-nav" aria-label="Capítulos"><div>{nav.map(n=><a key={n.id} href={"#"+n.id} aria-current={active===n.id?"location":undefined} onClick={()=>setActive(n.id)}>{n.tag}</a>)}</div></nav>
 <main>
  <section id="panorama" className="lx-overview lx-observe">
   <div className="lx-intro"><div><span className="lf-overline"><MapPin size={14}/> LINHA FORMOSA · CORONEL MARTINS, SC</span><h1>Linha Formosa.<br/><span className="lf-gradient-text">Conheça a propriedade.</span></h1></div><p>Uma propriedade rural de 14,5 hectares, com dois aviários em operação, áreas agrícolas, recursos hídricos e residência. Explore as instalações e conheça os recursos disponíveis para morar e produzir no campo.</p></div>
   <div className="lx-hero"><div className="lx-hero-image" key={heroIds[hero]}><Photo id={heroIds[hero]} priority={hero===0}/></div><div className="lx-hero-shade"/><div className="lx-hero-label lf-glass"><Camera size={17}/> {getPhoto(heroIds[hero]).title}</div><button className="lx-photo-open lf-glass" aria-label="Ampliar vista aérea" onClick={()=>open({ids:heroIds,index:hero})}><Maximize2 size={19}/></button><div className="lx-hero-control lf-glass"><button aria-label="Vista anterior" onClick={()=>setHero(i=>(i+heroIds.length-1)%heroIds.length)}><ChevronLeft size={20}/></button><span>{hero+1} / {heroIds.length}</span><button aria-label="Próxima vista" onClick={()=>setHero(i=>(i+1)%heroIds.length)}><ChevronRight size={20}/></button></div><div className="lx-hero-title"><span>FOTOGRAFIA REAL</span><strong>Vista geral da propriedade.<br/>Coronel Martins, SC.</strong></div></div>
   <div className="lx-overview-stats">{[["14,5 ha","Área total","terra"],["2.700 m²","Aviários","producao"],["Até 7","Lotes/ano","producao"],["3","Fontes de água","agua"],["120 m²","Residência","moradia"]].map(([v,l,id])=><a key={l} href={"#"+id}><strong>{v}</strong><span>{l}</span><ArrowUpRight size={14}/></a>)}</div>
   <div className="lx-intro-foot"><span>Vista aérea real. As divisas cadastrais não estão demarcadas.</span><a href="#producao" className="lf-text-link">Explorar características <ArrowDown size={15}/></a></div>
  </section>
  <div className="lx-body"><aside className="lx-sidebar"><span className="lf-overline">EXPLORAR</span>{nav.map((n,i)=><a key={n.id} href={"#"+n.id} aria-current={active===n.id?"location":undefined} onClick={()=>setActive(n.id)}><small>{String(i).padStart(2,"0")}</small>{n.tag}<ChevronRight size={15}/></a>)}<a className="lf-pill lf-blue" href={wa} target="_blank" rel="noreferrer">Falar com o proprietário</a></aside><div className="lx-content">{propertyChapters.map((c,i)=><Chapter chapter={c} number={i+1} key={c.id} open={open}/>)}
  <section id="galeria" className="lx-gallery lx-observe"><div className="lx-section-title"><span className="lx-index">08 / Acervo fotográfico</span><h2>Galeria de fotografias.</h2><p>Conheça outras perspectivas da paisagem, das áreas de cultivo e dos ambientes da propriedade.</p></div><div className="lx-gallery-grid">{explorerGallery.map((id,i)=>{const p=getPhoto(id);return <button key={p.id} onClick={()=>open({ids:explorerGallery,index:i})}><Photo id={p.id}/><span>{p.title}<Maximize2 size={14}/></span></button>})}</div></section>
  <section id="contato" className="lx-contact lx-observe"><span className="lf-overline">CONTATO DIRETO</span><h2>Agende sua visita.</h2><p>Converse diretamente com os proprietários para consultar o preço, a documentação, os equipamentos incluídos e combinar uma visita. É a melhor forma de conhecer as instalações e avaliar a propriedade pessoalmente.</p><div className="lf-actions"><a className="lf-pill lf-blue" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={18}/> WhatsApp</a><a className="lf-pill lf-outline" href={"tel:+"+SITE_CONFIG.whatsapp}><Phone size={16}/> Ligar agora</a></div><p className="lx-disclaimer">Negociação diretamente com os proprietários.</p></section></div></div>
 </main>
 <dialog ref={dialog} className="lf-lightbox" onClose={()=>setView(null)} onKeyDown={e=>{if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)}}>{view&&<><div className="lf-lightbox-top"><span>{getPhoto(view.ids[view.index]).title} · {view.index+1}/{view.ids.length}</span><button className="lf-icon" onClick={()=>dialog.current?.close()} aria-label="Fechar fotografia"><X size={20}/></button></div><div className="lf-lightbox-image"><Photo id={view.ids[view.index]} contain/></div><div className="lf-actions"><button className="lf-pill lf-outline" onClick={()=>step(-1)}><ChevronLeft size={18}/> Anterior</button><button className="lf-pill lf-outline" onClick={()=>step(1)}>Próxima <ChevronRight size={18}/></button></div></>}</dialog>
 <footer className="lf-footer"><span>© Pertussatti · Linha Formosa</span><span>Fotografias reais · Agosto de 2026</span><Link href="/venda">Apresentação comercial <ArrowUpRight size={13}/></Link></footer>
 </div>
}
