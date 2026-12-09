"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown, ArrowRight, MapPin, MessageCircle, Menu, X, ChevronLeft, ChevronRight, Maximize2, Phone, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/app/lib/constants";

// Replace illustrative entries with reviewed, locally optimized photographs.
// A real entry must describe the actual subject and use a local /images/property/ path.
type Photo = { id: string; category: string; title: string; src: string; alt: string; illustrative: boolean };
const photos: Photo[] = [
  {id:"land",category:"Paisagem",title:"A paisagem rural",src:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=85",alt:"Paisagem rural genérica, imagem ilustrativa",illustrative:true},
  {id:"poultry",category:"Produção",title:"Avicultura",src:"https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=1200&q=85",alt:"Avicultura, imagem ilustrativa",illustrative:true},
  {id:"water",category:"Água",title:"Recursos hídricos",src:"https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&q=85",alt:"Paisagem natural, imagem ilustrativa",illustrative:true},
  {id:"fields",category:"Paisagem",title:"Uso do solo",src:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=85",alt:"Paisagem de campo, imagem ilustrativa",illustrative:true},
  {id:"energy",category:"Infraestrutura",title:"Energia solar",src:"https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=85",alt:"Energia fotovoltaica, imagem ilustrativa",illustrative:true},
  {id:"house",category:"Residência",title:"Moradia",src:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=85",alt:"Residência genérica, imagem ilustrativa",illustrative:true},
];
const chapters = [
 {id:"producao",number:"01",tag:"Produção avícola",headline:"Uma estrutura produtiva em operação.",body:"Dois aviários destinados à produção integrada de frangos de corte, por meio da Cooperalfa e Aurora. A estrutura reúne 2.700 m², com o segundo aviário reformado.",photo:"poultry",facts:[["1.200 m²","Aviário 1 · 12 × 100 m"],["1.500 m²","Aviário 2 · 12 × 125 m"],["Até 7","Lotes anuais informados"]]},
 {id:"agua",number:"02",tag:"Recursos hídricos",headline:"Água como patrimônio produtivo.",body:"Três fontes naturais, dois açudes destinados à piscicultura, reservatório para gado e uma cisterna de grande capacidade. O maior açude possui aerador.",photo:"water",facts:[["3","Fontes naturais"],["4.914 m²","Área somada dos açudes"],["1,6 milhão L","Capacidade informada da cisterna"]]},
 {id:"terra",number:"03",tag:"Terra e diversificação",headline:"Espaço para diferentes atividades.",body:"Área total de 14,5 hectares, com agricultura, áreas destinadas à pecuária, eucaliptos e reserva legal. O uso futuro depende das condições e restrições aplicáveis à propriedade.",photo:"fields",facts:[["4 ha","Área agrícola em uso"],["~8 ha","Potencial agrícola informado"],["~3 ha","Eucaliptos"]]},
 {id:"energia",number:"04",tag:"Infraestrutura",headline:"Tecnologia a serviço da produção.",body:"Sistema fotovoltaico conectado à rede, gerador Bambozzi de 80 kVA com motor Mercedes-Benz 1113, internet Starlink e equipamentos para apoio à produção.",photo:"energy",facts:[["57","Módulos fotovoltaicos"],["4.600–4.900","kWh/mês informados"],["1,7 km","Distância informada da rede trifásica"]]},
 {id:"moradia",number:"05",tag:"Residência",headline:"Um lugar para viver, além de produzir.",body:"Residência mista de dois pisos, com salas, varandas e pomar. A propriedade reúne moradia e atividades produtivas em um mesmo espaço.",photo:"house",facts:[["120 m²","Área aproximada"],["3","Quartos"],["2","Banheiros"]]},
];
const nav = [{id:"propriedade",label:"Propriedade"},{id:"producao",label:"Produção"},{id:"galeria",label:"Galeria"},{id:"localizacao",label:"Localização"}];
const categories = ["Todas","Paisagem","Produção","Água","Infraestrutura","Residência"];
const whatsapp = "https://wa.me/" + SITE_CONFIG.whatsapp + "?text=" + encodeURIComponent("Olá! Tenho interesse na propriedade rural em Coronel Martins. Gostaria de receber mais informações e agendar uma visita.");
const serif = "font-[Georgia,serif] font-normal tracking-[-0.045em]";
function PhotoView({photo, priority=false, className=""}:{photo:Photo;priority?:boolean;className?:string}){
 return <div className={"relative overflow-hidden bg-[#d8d8ca] "+className}>
  <Image src={photo.src} alt={photo.alt} fill priority={priority} sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 50vw" className="object-cover"/>
  {photo.illustrative && <span className="absolute bottom-3 left-3 z-10 rounded-sm bg-black/75 px-2.5 py-1.5 text-[10px] tracking-wide text-white">Imagem ilustrativa</span>}
 </div>;
}
function SectionLabel({children}:{children:React.ReactNode}){return <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.23em] text-[#617054]"><span className="h-px w-8 bg-current"/>{children}</div>}
function ContactLink({children, light=false}:{children:React.ReactNode;light?:boolean}){return <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={"inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 "+(light?"bg-[#f4f2e9] text-[#182d25] hover:bg-white":"bg-[#253e30] text-white hover:bg-[#3a5442]")}>{children}<ArrowUpRight size={17}/></a>}
export default function LandingPage(){
 const [menu,setMenu]=useState(false);
 const [category,setCategory]=useState("Todas");
 const [active,setActive]=useState(0);
 const dialog=useRef<HTMLDialogElement>(null);
 const filtered=photos.filter(p=>category==="Todas"||p.category===category);
 const openPhoto=(i:number)=>{setActive(i);dialog.current?.showModal()};
 const closePhoto=()=>dialog.current?.close();
 const step=(direction:number)=>setActive(i=>(i+direction+filtered.length)%filtered.length);
 const hero=photos[0];
 return <div className="bg-[#f5f3ed] text-[#24362d] selection:bg-[#c4cba8]">
  <header className="sticky top-0 z-40 border-b border-[#253e30]/10 bg-[#f5f3ed]/95 backdrop-blur-xl">
   <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-5 px-5 md:px-12">
    <Link href="/venda" aria-label="Pertussatti, início" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full border border-[#52634b] font-[Georgia,serif] text-2xl">P</span><span><span className="block font-[Georgia,serif] text-[21px] leading-tight tracking-wide">Pertussatti</span><span className="block text-[9px] uppercase tracking-[0.25em] text-[#697467]">Propriedade rural</span></span></Link>
    <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">{nav.map(n=><a key={n.id} href={"#"+n.id} className="text-sm font-medium text-[#49584d] hover:text-[#182d25]">{n.label}</a>)}</nav>
    <div className="hidden sm:block"><ContactLink>Agendar visita</ContactLink></div>
    <button type="button" aria-label={menu?"Fechar menu":"Abrir menu"} aria-expanded={menu} onClick={()=>setMenu(!menu)} className="grid h-11 w-11 place-items-center rounded-full border border-[#253e30]/20 lg:hidden">{menu?<X size={22}/>:<Menu size={22}/>}</button>
   </div>
   {menu&&<nav className="border-t border-[#253e30]/10 px-5 py-6 lg:hidden" aria-label="Menu móvel">{nav.map(n=><a key={n.id} onClick={()=>setMenu(false)} href={"#"+n.id} className="block border-b border-[#253e30]/10 py-4 text-lg">{n.label}</a>)}<div className="mt-5"><ContactLink>Agendar visita</ContactLink></div></nav>}
  </header>
  <main>
   <section className="relative isolate overflow-hidden bg-[#20352a] text-white">
    <div className="absolute inset-0"><Image src={hero.src} alt={hero.alt} fill priority sizes="100vw" className="object-cover object-center"/><div className="absolute inset-0 bg-gradient-to-r from-[#12291e]/95 via-[#162d21]/65 to-[#162d21]/15"/><div className="absolute inset-0 bg-gradient-to-t from-[#14291e]/80 via-transparent to-transparent"/></div>
    <div className="relative mx-auto flex min-h-[650px] max-w-[1440px] flex-col justify-between px-6 pb-8 pt-20 md:min-h-[700px] md:px-12 md:pt-28 lg:min-h-[78svh]">
      <div className="max-w-[790px]"><p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#e2e4cb]"><span className="h-px w-8 bg-[#d8d8ad]"/>Coronel Martins · Santa Catarina</p><h1 className={serif+" max-w-3xl text-[clamp(3.3rem,7.5vw,7.4rem)] leading-[0.98]"}>Terra, produção<br className="hidden sm:block"/> e futuro.</h1><p className="mt-7 max-w-xl text-base leading-relaxed text-[#e8ede5] md:text-xl">Uma propriedade rural de 14,5 hectares, com estrutura avícola, recursos hídricos e energia fotovoltaica, no oeste catarinense.</p><div className="mt-9 flex flex-wrap items-center gap-4"><ContactLink light>Conhecer e agendar visita</ContactLink><a href="#propriedade" className="inline-flex min-h-12 items-center gap-2 px-3 text-sm font-medium text-white hover:underline">Explorar a propriedade <ArrowDown size={16}/></a></div></div>
      <div className="mt-16 flex items-end justify-between gap-4 border-t border-white/30 pt-5"><span className="text-xs uppercase tracking-[0.2em] text-[#d6dfd1]">Propriedade à venda</span>{hero.illustrative&&<span className="rounded-sm bg-black/55 px-2 py-1 text-[10px]">Imagem ilustrativa · Acervo real em preparação</span>}</div>
    </div>
   </section>
   <section id="propriedade" className="scroll-mt-24 border-b border-[#263b30]/10">
    <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-[#263b30]/10 px-5 md:grid-cols-4 md:px-12">{[["14,5 ha","Área total"],["2.700 m²","Estrutura avícola"],["3","Fontes naturais"],["57","Módulos solares"]].map(([v,l],i)=><div key={l} className={"px-4 py-8 md:px-8 md:py-12 "+(i>1?"border-t border-[#263b30]/10 md:border-t-0":"")}><p className={serif+" text-3xl leading-tight md:text-5xl"}>{v}</p><p className="mt-2 text-xs font-medium text-[#667264] md:text-sm">{l}</p></div>)}</div>
   </section>
   <section className="mx-auto grid max-w-[1440px] gap-10 px-6 py-20 md:grid-cols-[1.15fr_0.85fr] md:items-end md:px-12 md:py-28">
    <div><SectionLabel>Uma propriedade em perspectiva</SectionLabel><h2 className={serif+" max-w-3xl text-[clamp(2.6rem,5vw,5.3rem)] leading-[1.02]"}>Mais do que terra.<br/><span className="text-[#788164]">Uma estrutura rural.</span></h2></div>
    <p className="max-w-lg text-lg leading-[1.8] text-[#596457]">Produção avícola, piscicultura, agricultura, silvicultura e moradia. Conheça os diferentes ambientes, as instalações e os recursos que compõem a propriedade, antes de planejar uma visita.</p>
   </section>
   <section aria-label="Características da propriedade" className="mx-auto max-w-[1440px] space-y-6 px-5 pb-20 md:space-y-10 md:px-12 md:pb-28">
    {chapters.map((c,i)=>{
      const p=photos.find(p=>p.id===c.photo)!;
      return <article id={c.id} key={c.id} className="grid scroll-mt-28 overflow-hidden rounded-[4px] border border-[#263b30]/10 bg-[#fbfaf6] md:min-h-[480px] md:grid-cols-2">
        <PhotoView photo={p} className={"min-h-[270px] md:min-h-full "+(i%2?"md:order-2":"")}/>
        <div className="flex flex-col justify-center px-6 py-9 md:px-10 lg:px-14 lg:py-14"><div className="mb-5 flex items-center justify-between gap-3"><SectionLabel>{c.tag}</SectionLabel><span className="font-[Georgia,serif] text-3xl text-[#a5ad95]">{c.number}</span></div><h3 className={serif+" text-3xl leading-[1.12] lg:text-[44px]"}>{c.headline}</h3><p className="mt-5 text-[15px] leading-7 text-[#596457]">{c.body}</p><div className="mt-7 grid grid-cols-1 divide-y divide-[#253e30]/10 border-y border-[#253e30]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">{c.facts.map(([v,l])=><div key={l} className="px-1 py-3 sm:px-3 sm:py-5"><div className={serif+" text-2xl leading-tight lg:text-[26px]"}>{v}</div><div className="mt-1 text-[11px] leading-relaxed text-[#697467]">{l}</div></div>)}</div></div>
      </article>
    })}
    <div className="grid gap-6 border-y border-[#263b30]/15 px-1 py-9 md:grid-cols-[1fr_1.8fr] md:items-center md:py-14"><div><SectionLabel>Equipamentos</SectionLabel><h3 className={serif+" text-3xl md:text-4xl"}>Apoio às atividades rurais.</h3></div><p className="text-base leading-7 text-[#596457]">Trator Valmet 62 ID com concha traseira, picador de lenha hidráulico, desidratador e espalhador de cal. A relação de itens integrantes da negociação deve ser confirmada diretamente com os proprietários.</p></div>
   </section>
   <section id="galeria" className="scroll-mt-20 bg-[#e9e8df] py-16 md:py-24">
    <div className="mx-auto max-w-[1440px] px-5 md:px-12"><SectionLabel>Galeria</SectionLabel><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><h2 className={serif+" text-4xl md:text-6xl"}>Conheça os ambientes.</h2><p className="max-w-md text-sm leading-relaxed text-[#596457]">{photos.some(p=>p.illustrative)?"Acervo fotográfico real em preparação. As imagens identificadas como ilustrativas não representam a propriedade.":"Fotografias da propriedade organizadas por tema."}</p></div>
    <div className="mt-8 flex flex-wrap gap-2" aria-label="Filtrar galeria">{categories.map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>{setCategory(c);setActive(0)}} className={"rounded-full border px-4 py-2 text-sm transition-colors "+(category===c?"border-[#253e30] bg-[#253e30] text-white":"border-[#253e30]/20 hover:border-[#253e30]")}>{c}</button>)}</div>
    <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((p,i)=><button key={p.id} type="button" onClick={()=>openPhoto(i)} className="group relative overflow-hidden rounded-[4px] bg-[#d0d5c8] text-left focus-visible:outline-2 focus-visible:outline-offset-2"><PhotoView photo={p} className="aspect-[4/3]"/><div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 bg-gradient-to-b from-black/70 to-transparent px-4 py-4 text-white"><span className="text-sm font-medium">{p.title}</span><Maximize2 size={17}/></div></button>)}</div>
    </div>
    <dialog ref={dialog} onKeyDown={e=>{if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)}} className="fixed inset-0 m-auto max-h-[94dvh] w-[95vw] max-w-[1100px] overflow-auto rounded-lg bg-[#172c23] p-4 text-white backdrop:bg-black/85">
     {filtered[active]&&<><div className="mb-3 flex items-center justify-between"><p className="text-sm">{filtered[active].title} · {active+1}/{filtered.length}</p><button type="button" onClick={closePhoto} aria-label="Fechar fotografia" className="rounded-full p-2 hover:bg-white/10"><X/></button></div><div className="relative h-[55dvh] min-h-[230px]"><Image src={filtered[active].src} alt={filtered[active].alt} fill sizes="95vw" className="object-contain"/>{filtered[active].illustrative&&<span className="absolute bottom-2 left-2 bg-black/70 px-2 py-1 text-xs">Imagem ilustrativa</span>}</div><div className="mt-4 flex justify-between"><button type="button" onClick={()=>step(-1)} className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2"><ChevronLeft size={18}/>Anterior</button><button type="button" onClick={()=>step(1)} className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2">Próxima<ChevronRight size={18}/></button></div></>}
    </dialog>
   </section>
   <section id="localizacao" className="mx-auto grid max-w-[1440px] scroll-mt-24 gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:px-12 md:py-28">
    <div><SectionLabel>Localização</SectionLabel><h2 className={serif+" text-4xl md:text-6xl"}>Oeste de<br/>Santa Catarina.</h2><p className="mt-6 flex items-center gap-2 text-sm font-semibold"><MapPin size={18}/>Coronel Martins, SC</p><p className="mt-4 max-w-md leading-7 text-[#596457]">Segundo as informações cadastradas, a propriedade está a aproximadamente 3 km do centro e 300 metros da rodovia SC-482. A localização exata e o acesso podem ser confirmados no agendamento.</p><a href="https://www.google.com/maps/search/?api=1&query=Coronel+Martins+Santa+Catarina" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 border-b border-[#253e30] pb-1 text-sm font-semibold">Conhecer a região <ArrowUpRight size={16}/></a></div>
    <div className="overflow-hidden rounded-[4px] border border-[#253e30]/15 bg-[#e4e6dc]"><iframe title="Mapa do município de Coronel Martins, Santa Catarina" src="https://maps.google.com/maps?q=Coronel+Martins+Santa+Catarina&t=&z=12&ie=UTF8&iwloc=&output=embed" className="block h-[340px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><div className="px-4 py-3 text-xs text-[#596457]">Mapa regional · não indica as divisas nem a posição exata do imóvel.</div></div>
   </section>
   <section id="contato" className="bg-[#20372b] text-[#f5f3ed]"><div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-20 md:grid-cols-[1.2fr_0.8fr] md:items-center md:px-12 md:py-24"><div><p className="mb-5 text-xs uppercase tracking-[0.22em] text-[#c4d0ba]">Contato direto</p><h2 className={serif+" text-4xl leading-[1.06] md:text-6xl"}>O próximo passo<br/>é conhecer de perto.</h2><p className="mt-6 max-w-lg text-base leading-7 text-[#d1dbcd]">Solicite informações comerciais, confirme as características da propriedade e combine uma visita diretamente com os responsáveis.</p></div><div className="border-t border-white/20 pt-7 md:border-l md:border-t-0 md:pl-10 md:pt-0"><ContactLink light>Conversar pelo WhatsApp</ContactLink><div className="mt-6 space-y-4 text-sm"><a href={"tel:+"+SITE_CONFIG.whatsapp} className="flex items-center gap-3 text-[#e1e8df] hover:underline"><Phone size={17}/>{SITE_CONFIG.phone}</a><a href={"mailto:"+SITE_CONFIG.email} className="flex items-center gap-3 text-[#e1e8df] hover:underline"><Mail size={17}/>{SITE_CONFIG.email}</a></div></div></div></section>
  </main>
  <footer className="bg-[#192e24] text-[#bfcabf]"><div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-6 py-7 text-xs md:flex-row md:items-center md:justify-between md:px-12"><p>© Pertussatti · Coronel Martins, Santa Catarina</p><Link href="/" className="inline-flex items-center gap-2 hover:text-white">Versão informativa <ArrowRight size={14}/></Link></div><p className="mx-auto max-w-[1440px] px-6 pb-6 text-[11px] leading-relaxed text-[#a9b8a9] md:px-12">Dados provenientes do cadastro anterior e sujeitos a confirmação pelos responsáveis. Não constituem garantia de produção, rendimento ou condições da negociação.</p></footer>
  <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp" className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full border border-white/20 bg-[#253e30] text-white shadow-xl hover:bg-[#3a5442]"><MessageCircle size={25}/></a>
 </div>;
}
