import React, { useEffect, useMemo, useState } from 'react';
import { Camera, CalendarDays, ChevronDown, Clock3, Heart, Leaf, MapPin, Menu, X } from 'lucide-react';
import { DEFAULT_DATA, Language, WeddingData } from '../types';
import { validateWeddingData } from '../wedding-schema';
import LanguageSwitch from './LanguageSwitch';

const PALETTES = {
  sage: { name: 'Sage', primary: '#858A62', ink: '#34372A', paper: '#F7F1E5', card: '#FFFCF5', line: '#D9D0B9', flower: '#F4E9D8' },
  blush: { name: 'Blush', primary: '#B77F78', ink: '#573D3B', paper: '#FBF0EC', card: '#FFFAF7', line: '#E6C9C2', flower: '#F5DFD9' },
  lavender: { name: 'Lavender', primary: '#9182A6', ink: '#494052', paper: '#F5F0F7', card: '#FFFCFF', line: '#D8CDE3', flower: '#EAE2F0' }
};
type PaletteKey = keyof typeof PALETTES;

const SecretGardenPreview: React.FC<{lang: Language; setLang: (l: Language) => void}> = ({ lang, setLang }) => {
  const [data, setData] = useState<WeddingData>(DEFAULT_DATA);
  const [paletteKey, setPaletteKey] = useState<PaletteKey>('sage');
  const [opened, setOpened] = useState(false);
  const [envelopeOpening, setEnvelopeOpening] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const palette = PALETTES[paletteKey];
  const hero = data.images.hero || 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=90&w=1800';
  const storyImage = data.gallery?.[0] || 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1200';
  const venueImage = data.gallery?.[1] || 'https://images.pexels.com/photos/169190/pexels-photo-169190.jpeg?auto=compress&cs=tinysrgb&w=1200';
  const gallery = data.gallery?.length ? data.gallery : [storyImage, hero, venueImage];
  const openEnvelope = () => { if (envelopeOpening || opened) return; setEnvelopeOpening(true); window.setTimeout(() => setOpened(true), 850); };
  const t = useMemo(() => ({
    en: { welcome:'Welcome', story:'Our Story', schedule:'Event Schedule', venue:'The Venue', gallery:'Gallery', rsvp:'RSVP', reply:'We would be grateful for your response by September 15, 2026.', attend:'I will attend', decline:'I cannot attend', scroll:'SCROLL', invitation:'You are Cordially Invited', thank:'Thank you for being a part of our story.', open:'Open Invitation', storyCopy:'A journey of two hearts, from a chance meeting to a lifetime together.', viewMap:'View on Google Map' },
    ja: { welcome:'ようこそ', story:'ふたりの物語', schedule:'当日のスケジュール', venue:'会場のご案内', gallery:'ギャラリー', rsvp:'ご出欠', reply:'2026年9月15日までにご返信いただけますと幸いです。', attend:'出席します', decline:'欠席します', scroll:'スクロール', invitation:'心を込めてご招待いたします', thank:'私たちの物語の一部となってくださり、ありがとうございます。', open:'招待状を開く', storyCopy:'偶然の出会いから始まった、ふたりの物語。', viewMap:'Google マップを見る' },
    my: { welcome:'ကြိုဆိုပါသည်', story:'တို့၏အချစ်ဇာတ်လမ်း', schedule:'ပွဲအစီအစဉ်', venue:'မင်္ဂလာခန်းမ', gallery:'အမှတ်တရဓာတ်ပုံများ', rsvp:'အကြောင်းပြန်ရန်', reply:'စက်တင်ဘာ ၁၅၊ ၂၀၂၆ မတိုင်မီ အကြောင်းပြန်ပေးပါရန် မေတ္တာရပ်ခံပါသည်။', attend:'တက်ရောက်ပါမည်', decline:'မတက်ရောက်နိုင်ပါ', scroll:'အောက်သို့ဆင်းရန်', invitation:'လေးစားစွာ ဖိတ်ကြားအပ်ပါသည်', thank:'ကျွန်ုပ်တို့၏ အမှတ်တရနေ့လေးတွင် ပါဝင်ပေးသည့်အတွက် ကျေးဇူးတင်ပါသည်။', open:'ဖိတ်စာဖွင့်ရန်', storyCopy:'မထင်မှတ်သော တွေ့ဆုံမှုမှ တစ်ဘဝတာအတူတူ လျှောက်လှမ်းခြင်းသို့။', viewMap:'Google Map ကြည့်ရန်' }
  })[lang], [lang]);

  useEffect(() => {
    Promise.all([
      fetch('./preview-wedding.json').then(r => { if (!r.ok) throw new Error('Shared preview data unavailable'); return r.json(); }),
      fetch('./designs/secret_garden.json').then(r => { if (!r.ok) throw new Error('Design configuration unavailable'); return r.json(); })
    ]).then(([weddingData, designConfig]) => {
      setData(validateWeddingData({
        ...DEFAULT_DATA, ...weddingData, ...designConfig,
        location: { ...DEFAULT_DATA.location, ...(weddingData.location || {}) },
        images: { ...DEFAULT_DATA.images, ...(weddingData.images || {}) },
        theme: { ...DEFAULT_DATA.theme, ...(designConfig.theme || {}) },
        fonts: { ...DEFAULT_DATA.fonts, ...(designConfig.fonts || {}) },
        visuals: { ...DEFAULT_DATA.visuals, ...(designConfig.visuals || {}) },
        googleFormUrl: '', googleScriptUrl: '', musicUrl: ''
      }));
    }).catch(() => setData(DEFAULT_DATA));
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowRight') setLightboxIndex(i => i === null ? null : (i + 1) % gallery.length);
      if (event.key === 'ArrowLeft') setLightboxIndex(i => i === null ? null : (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, gallery.length]);

  useEffect(() => {
    const nodes = document.querySelectorAll('.sg-animate');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('sg-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('sg-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [opened]);

  const date = new Date(data.date);
  const formattedDate = isNaN(date.getTime()) ? 'OCT 16, 2026' : date.toLocaleDateString(lang === 'ja' ? 'ja-JP' : lang === 'my' ? 'en-GB' : 'en-US', { year:'numeric', month:'short', day:'2-digit' }).toUpperCase();
  const jump = (id: string) => { document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); setMenuOpen(false); };
  const names = <>{data.groomName.en}<span className="block italic font-light my-1">&</span>{data.brideName.en}</>;
  const mapEmbedUrl = data.location.mapUrl || "https://www.google.com/maps?q=AMANDAN+HILLS,+Atsugi,+Kanagawa,+Japan&output=embed";
  const mapOpenUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(data.location.address.en || data.location.name.en);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: palette.paper, color: palette.ink, fontFamily: '"Cormorant Garamond", Georgia, serif' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@400;500;600&display=swap');
        .sg-card{background:var(--sg-card);border:1px solid var(--sg-line);box-shadow:0 12px 32px rgba(71,59,39,.08)}
        .sg-kicker{font:500 9px/1.4 'DM Sans',sans-serif;letter-spacing:.24em;text-transform:uppercase}
        .sg-heading{font-size:clamp(2.1rem,5vw,4rem);font-weight:400;font-style:italic;line-height:1}
        .sg-botanical{background-image:radial-gradient(ellipse at 0 0,rgba(131,143,91,.15),transparent 35%),radial-gradient(ellipse at 100% 100%,rgba(202,170,135,.14),transparent 34%)}
        .sg-photo{object-fit:cover;width:100%;height:100%;display:block;transition:transform .9s cubic-bezier(.2,.7,.2,1)}\n        .sg-photo-frame{overflow:hidden;background:linear-gradient(135deg,#e8e0d0,#f9f4e9)}\n        .sg-photo-frame:hover .sg-photo{transform:scale(1.045)}\n        .sg-envelope{position:relative;isolation:isolate;background:linear-gradient(145deg,#fffdf7,#e9dfc9);box-shadow:0 24px 70px rgba(61,52,34,.22);border:1px solid #d9c9a8;border-radius:5px}\n        .sg-envelope:before{content:'';position:absolute;inset:0;background:linear-gradient(145deg,transparent 49.6%,#dfd2b8 50%,transparent 50.5%),linear-gradient(215deg,transparent 49.6%,#e6d9c1 50%,transparent 50.5%);z-index:1;pointer-events:none}\n        .sg-envelope:after{content:'';position:absolute;left:0;right:0;bottom:0;height:68%;background:linear-gradient(145deg,transparent 49.5%,#f4ecdc 50%,#e6dac3 100%);clip-path:polygon(0 100%,50% 0,100% 100%);z-index:2;pointer-events:none}\n        .sg-envelope-open .sg-envelope-flap{transform:rotateX(180deg)}\n        .sg-envelope-flap{position:absolute;inset:0 0 auto;height:56%;background:linear-gradient(180deg,#eee4d1,#e4d7bd);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .85s cubic-bezier(.2,.8,.2,1);z-index:3}\n        .sg-reveal{animation:sg-rise .9s cubic-bezier(.2,.7,.2,1) both}\n        @keyframes sg-rise{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}\n        .sg-animate{opacity:0;transform:translateY(28px);transition:opacity .85s ease,transform .85s cubic-bezier(.2,.7,.2,1)}\n        .sg-animate.sg-visible{opacity:1;transform:translateY(0)}\n        @media(prefers-reduced-motion:reduce){.sg-animate{opacity:1;transform:none;transition:none}.sg-photo{transition:none}}
        .sg-button{border:1px solid var(--sg-primary);border-radius:999px;padding:11px 24px;font:500 10px 'DM Sans',sans-serif;letter-spacing:.08em;text-transform:uppercase}
        @media(min-width:900px){.sg-content{max-width:1180px;margin:auto;padding-left:36px;padding-right:36px}}
      `}</style>
      <div style={{'--sg-primary':palette.primary,'--sg-ink':palette.ink,'--sg-paper':palette.paper,'--sg-card':palette.card,'--sg-line':palette.line} as React.CSSProperties}>
        <div className="fixed top-3 right-3 z-40 flex items-center gap-2 rounded-full bg-white/80 backdrop-blur px-3 py-2 shadow-sm">
          <LanguageSwitch current={lang} onChange={setLang} />
          <button aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)} className="p-1">{menuOpen ? <X size={17}/> : <Menu size={17}/>}</button>
        </div>
        {menuOpen && <div className="fixed top-16 right-4 z-40 sg-card p-5 flex flex-col gap-3 text-sm">{[['Our Story','story'],['Event Schedule','schedule'],['The Venue','venue'],['Gallery','gallery'],['RSVP','rsvp']].map(([label,id])=><button key={id} onClick={()=>jump(id)} className="text-left">{label}</button>)}</div>}

        {!opened && <div className="fixed inset-0 z-50 flex items-center justify-center p-5 sm:p-8" style={{background:palette.paper}}>
          <div className="absolute inset-0 sg-botanical opacity-80"/>
          <div className="relative w-full max-w-sm text-center sg-reveal">
            <p className="sg-kicker mb-5">A little something for you</p>
            <button type="button" aria-label={t.open} onClick={openEnvelope} className={`sg-envelope w-full aspect-[1.48] overflow-hidden ${envelopeOpening ? "sg-envelope-open" : ""}`}>
              <div className="absolute inset-0 opacity-35" style={{backgroundImage:"radial-gradient(ellipse at 20% 20%,rgba(131,143,91,.28),transparent 45%),radial-gradient(ellipse at 80% 70%,rgba(202,170,135,.28),transparent 45%)"}}/>
              <div className="absolute inset-0 z-[4] flex flex-col items-center justify-center pt-3">
                <span className="sg-kicker text-[#746746]">With love</span><span className="mt-2 text-4xl italic text-[#4b4938]">N <span className="text-2xl">&</span> H</span>
                <span className="mt-4 rounded-full w-12 h-12 flex items-center justify-center text-white text-xs shadow-lg border border-[#d8c49b]" style={{background:palette.primary}}>N&H</span>
              </div><div className="sg-envelope-flap"/>
            </button>
            <p className="mt-7 sg-kicker">Amoré Wedding Tokyo</p><p className="mt-3 text-3xl italic">{t.invitation}</p>
            <button className="sg-button mt-6" style={{background:palette.primary,color:"#fff"}} onClick={openEnvelope}>{t.open} →</button>
            <p className="mt-4 text-xs opacity-60">Tap the envelope to begin</p>
          </div>
        </div>}

        <header className="relative min-h-[92svh] md:min-h-[900px] flex items-center justify-center px-4 py-16">
          <div className="absolute inset-0">
            <img src={hero} onError={e=>{(e.currentTarget as HTMLImageElement).src='https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=1200';}} className="sg-photo" alt="Garden wedding arch"/>
            <div className="absolute inset-0" style={{background:'linear-gradient(180deg,rgba(248,242,229,.14),rgba(248,242,229,.12) 50%,rgba(248,242,229,.6))'}}/>
          </div>
          <div className="relative text-center w-full max-w-xl px-5 py-14 md:py-20" style={{background:'rgba(250,247,238,.72)',backdropFilter:'blur(2px)',border:'1px solid rgba(255,255,255,.65)'}}>
            <p className="sg-kicker mb-7">The Wedding Of</p>
            <h1 className="text-5xl sm:text-7xl md:text-8xl italic leading-[.92]">{names}</h1>
            <div className="w-14 h-px mx-auto my-7" style={{background:palette.primary}}/>
            <p className="sg-kicker">{formattedDate}</p>
            <p className="sg-kicker mt-2">{data.location.name.en}</p>
            <button onClick={()=>jump('welcome')} className="mt-16 sg-kicker">{t.scroll} <ChevronDown className="mx-auto mt-2" size={16}/></button>
          </div>
        </header>

        <main className="sg-content px-4 py-12 md:py-20 space-y-8 md:space-y-12">
          <section id="welcome" className="sg-card sg-botanical sg-animate text-center relative p-10 md:p-20 overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 opacity-60" style={{background:'url(https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=500&q=80) center/cover',maskImage:'linear-gradient(135deg,#000,transparent)'}}/>
            <h2 className="sg-heading mb-7">{t.welcome}</h2>
            <p className="max-w-md mx-auto text-lg leading-relaxed">{data.message[lang]}</p>
            <div className="w-14 h-px mx-auto my-8" style={{background:palette.primary}}/>
            <p className="text-sm italic">{t.thank}</p>
          </section>

          <section id="story" className="grid md:grid-cols-2 sg-card sg-animate overflow-hidden">
            <div className="min-h-[300px] md:min-h-[520px]"><img src={storyImage} onError={e=>{(e.currentTarget as HTMLImageElement).src='https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=1200';}} className="sg-photo" alt="Couple in a garden"/></div>
            <div className="sg-botanical p-8 md:p-16 flex flex-col justify-center text-center">
              <p className="sg-kicker mb-5">A story in bloom</p><h2 className="sg-heading mb-7">{t.story}</h2>
              <p className="text-lg leading-relaxed max-w-sm mx-auto">{t.storyCopy}</p>
              <span className="mt-8 mx-auto" style={{color:palette.primary}}><Leaf size={26}/></span>
            </div>
          </section>

          {data.showSchedule && (
          <section id="schedule" className="sg-card sg-botanical sg-animate p-8 md:p-16">
            <div className="text-center mb-10"><p className="sg-kicker mb-4">A day to remember</p><h2 className="sg-heading">{t.schedule}</h2></div>
            <div className="max-w-2xl mx-auto relative">
              <div className="absolute left-[22px] top-3 bottom-3 w-px" style={{background:palette.line}}/>
              {(data.schedule || []).map((item,i)=><div key={i} className="relative grid grid-cols-[44px_74px_1fr] md:grid-cols-[44px_100px_1fr] items-center gap-3 py-4">
                <span className="relative z-10 w-11 h-11 rounded-full flex items-center justify-center bg-white border" style={{borderColor:palette.line,color:palette.primary}}>{i===0?<Heart size={17}/>:i===1?<Leaf size={17}/>:<CalendarDays size={17}/>}</span>
                <span className="text-lg">{item.time}</span><span className="text-base">{item.title[lang]}</span>
              </div>)}
            </div>
          </section>

          )}

          <section id="venue" className="grid md:grid-cols-2 sg-card sg-animate overflow-hidden">
            <div className="p-8 md:p-14 text-center flex flex-col justify-center order-2 md:order-1">
              <p className="sg-kicker mb-4">Where we gather</p><h2 className="sg-heading mb-5">{t.venue}</h2>
              <p className="text-2xl">{data.location.name[lang]}</p><p className="text-sm mt-2 leading-relaxed">{data.location.address[lang]}</p>
              <a className="sg-button mt-7 self-center" href={mapOpenUrl} target="_blank" rel="noreferrer">{t.viewMap} ↗</a>
            </div>
            <div className="min-h-[260px] md:min-h-[420px] order-1 md:order-2"><img src={venueImage} onError={e=>{(e.currentTarget as HTMLImageElement).src='https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=1200';}} className="sg-photo" alt="Wedding venue"/></div>
            <div className="order-3 md:col-span-2 border-t" style={{borderColor:palette.line}}>
              <div className="px-6 pt-7 pb-4 text-center"><p className="sg-kicker">Find your way</p><p className="text-sm mt-2 opacity-70">{data.location.address[lang]}</p></div>
              <div className="h-[280px] md:h-[380px] w-full bg-[#e7e1d3]">
                <iframe title="Wedding venue map" src={mapEmbedUrl} width="100%" height="100%" style={{border:0}} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              </div>
            </div>
          </section>

          {data.showGallery && (
          <section id="gallery" className="sg-card sg-animate p-7 md:p-12">
            <div className="text-center mb-8"><p className="sg-kicker mb-3">Little moments, forever</p><h2 className="sg-heading">{t.gallery}</h2></div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 items-center">
              {gallery.map((src,i)=><button type="button" key={src+i} onClick={()=>setLightboxIndex(i)} className={`sg-photo-frame group relative text-left ${i===0?'row-span-2 h-[300px] md:h-[390px]':'h-[145px] md:h-[188px]'}`} aria-label={`Open gallery photo ${i+1}`}>
                <img src={src} onError={e=>{(e.currentTarget as HTMLImageElement).src='https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=1200';}} className="sg-photo" alt={`Wedding gallery photo ${i+1}`}/>
                <span className="absolute bottom-2 right-2 rounded-full bg-white/85 p-2 opacity-0 group-hover:opacity-100 transition-opacity"><Camera size={15}/></span>
              </button>)}
            </div>
          </section>

          )}

          <section id="rsvp" className="sg-card sg-botanical sg-animate overflow-hidden">
            <div className="p-8 md:p-14 text-center">
              <p className="sg-kicker mb-4">Kindly reply</p><h2 className="sg-heading mb-5">{t.rsvp}</h2>
              <p className="max-w-md mx-auto text-lg">{t.reply}</p>
            </div>
            <div className="bg-white/70 border-t" style={{borderColor:palette.line}}>
              <div className="px-6 pb-10 text-center"><span className="inline-flex items-center rounded-full border px-4 py-2 text-xs tracking-[0.18em] uppercase" style={{borderColor:palette.line,color:palette.ink}}>Preview only · RSVP is disabled</span><p className="mt-3 text-sm opacity-70">The live RSVP form will appear when this invitation is published.</p></div>
            </div>
          </section>

          <footer className="text-center py-16">
            <div className="text-5xl italic mb-4">{data.groomName.en.charAt(0)}&{data.brideName.en.charAt(0)}</div>
            <div className="w-16 h-px mx-auto mb-5" style={{background:palette.primary}}/>
            <p className="text-xl italic mb-2">{t.thank}</p><p className="sg-kicker mt-8">Amoré Wedding Tokyo</p>
          </footer>
        </main>

        <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 rounded-full bg-white/90 shadow-lg border px-2 py-2 flex items-center gap-1" style={{borderColor:palette.line}}>
          {[['Envelope', 'welcome',<Heart size={15}/>],['Story','story',<Leaf size={15}/>],['Event','schedule',<Clock3 size={15}/>],['Venue','venue',<MapPin size={15}/>],['Gallery','gallery',<Camera size={15}/>],['RSVP','rsvp',<CalendarDays size={15}/>]].map(([label,id,icon])=><button key={String(id)} onClick={()=>jump(String(id))} className="flex flex-col items-center justify-center px-2 sm:px-3 text-[9px] gap-1" style={{color:palette.ink}}>{icon}<span>{label}</span></button>)}
        </div>

        {lightboxIndex !== null && <div className="fixed inset-0 z-[80] bg-[#17180f]/95 backdrop-blur-md flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={()=>setLightboxIndex(null)}>
          <button type="button" aria-label="Close gallery" className="absolute top-5 right-5 text-white p-3" onClick={()=>setLightboxIndex(null)}><X size={25}/></button>
          <button type="button" aria-label="Previous photo" className="absolute left-2 sm:left-6 text-white p-3" onClick={e=>{e.stopPropagation();setLightboxIndex(i=>(i===null?0:(i-1+gallery.length)%gallery.length));}}><ChevronDown className="rotate-90" size={30}/></button>
          <img src={gallery[lightboxIndex]} onError={e=>{(e.currentTarget as HTMLImageElement).src='https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=1200';}} alt={`Gallery photo ${lightboxIndex+1}`} className="max-h-[82vh] max-w-[88vw] object-contain shadow-2xl" onClick={e=>e.stopPropagation()}/>
          <button type="button" aria-label="Next photo" className="absolute right-2 sm:right-6 text-white p-3" onClick={e=>{e.stopPropagation();setLightboxIndex(i=>(i===null?0:(i+1)%gallery.length));}}><ChevronDown className="-rotate-90" size={30}/></button>
          <p className="absolute bottom-5 text-white/80 text-xs tracking-widest">{lightboxIndex+1} / {gallery.length}</p>
        </div>}
        <section className="pb-10 text-center">
          <p className="sg-kicker mb-4">Color Variations</p>
          <div className="flex justify-center gap-5">
            {(Object.keys(PALETTES) as PaletteKey[]).map(key=><button key={key} onClick={()=>setPaletteKey(key)} className="text-center">
              <span className="block w-16 h-24 sm:w-20 sm:h-28 rounded-xl border-2 shadow overflow-hidden mb-2" style={{borderColor:paletteKey===key?PALETTES[key].primary:'#fff',background:PALETTES[key].paper}}>
                <span className="block h-10 mt-4 mx-2 rounded-sm" style={{background:PALETTES[key].flower}}/><span className="block h-2 mx-3 mt-2 rounded" style={{background:PALETTES[key].primary}}/>
              </span><span className="text-xs">{PALETTES[key].name}{key==='sage'?' (Default)':''}</span>
            </button>)}
          </div>
        </section>
      </div>
    </div>
  );
};

export default SecretGardenPreview;
