import React, { useEffect, useState } from 'react';
import { Language } from '../types';
import LanguageSwitch from './LanguageSwitch';

interface TemplateEntry {
  id: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  previewImage: string;
  isDefault?: boolean;
}

const T = {
  en: {
    title: 'Choose Your Invitation',
    subtitle: 'Explore complete sample invitations before choosing the design for your wedding.',
    useThis: 'Preview Design',
    loading: 'Loading templates…',
    empty: 'No templates available right now — please check back soon.',
    defaultLabel: 'Default'
  },
  ja: {
    title: 'デザインを選んでください',
    subtitle: '完成した招待状のサンプルを見て、デザインをお選びください。',
    useThis: 'デザインをプレビュー',
    loading: '読み込み中…',
    empty: '現在利用可能なテンプレートはありません。',
    defaultLabel: '標準'
  },
  my: {
    title: 'သင့်ဖိတ်စာကို ရွေးချယ်ပါ',
    subtitle: 'ဒီဇိုင်းတစ်ခုချင်းစီ၏ ပြည့်စုံသော နမူနာဖိတ်စာကို ကြည့်ရှုပြီး ရွေးချယ်နိုင်ပါသည်။',
    useThis: 'ဒီဇိုင်းကြည့်ရန်',
    loading: 'လုပ်ဆောင်နေသည်…',
    empty: 'ယခုအချိန်တွင် တမ်ပလိတ်များ မရှိပါ။',
    defaultLabel: 'မူလဒီဇိုင်း'
  }
};


const SecretGardenThumbnail: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden bg-[#F4EBDD] p-2 sm:p-3">
    <div className="grid h-full grid-cols-[30%_1fr_1fr] grid-rows-3 gap-1.5 sm:gap-2">
      <div className="row-span-3 rounded-md overflow-hidden relative shadow-sm" style={{background:'linear-gradient(180deg,#d9ddc7,#f7f0df)'}}>
        <div className="absolute inset-1 rounded border border-white/70 flex flex-col items-center justify-center text-center p-1" style={{background:'linear-gradient(180deg,rgba(255,255,255,.15),rgba(255,255,255,.72))'}}>
          <span className="text-[7px] sm:text-[9px] tracking-[.2em] uppercase">The Wedding Of</span><span className="text-[clamp(12px,2vw,22px)] italic leading-tight mt-2">N & H</span><span className="text-[6px] sm:text-[8px] tracking-widest mt-3">OCT 16, 2026</span>
        </div>
      </div>
      <div className="rounded-md overflow-hidden relative" style={{background:'linear-gradient(135deg,#7c8761,#e7ddc3)'}}><div className="absolute inset-2 border border-white/60 rounded-sm flex items-center justify-center text-white text-[8px] sm:text-xs italic">The Invitation</div></div>
      <div className="rounded-md overflow-hidden relative bg-[#FFFCF5] p-2 flex flex-col justify-center text-center"><span className="text-[8px] sm:text-xs italic">Welcome</span><span className="text-[6px] sm:text-[8px] mt-2">A day to remember</span><div className="h-px bg-[#c7b995] mt-2 mx-3"/></div>
      <div className="rounded-md overflow-hidden relative bg-[#FFFCF5] p-2 flex flex-col justify-center text-center"><span className="text-[8px] sm:text-xs italic">Our Story</span><div className="mt-2 flex-1 rounded-sm" style={{background:'linear-gradient(135deg,#697956,#d6c7a4)'}}/></div>
      <div className="rounded-md overflow-hidden relative bg-[#FFFCF5] p-2 flex flex-col justify-center text-center"><span className="text-[8px] sm:text-xs italic">Event & RSVP</span><div className="mt-2 space-y-1 px-2"><div className="h-1 rounded bg-[#d7d0bd]"/><div className="h-1 rounded bg-[#d7d0bd] w-3/4 mx-auto"/><div className="h-1 rounded bg-[#87906a] w-1/2 mx-auto"/></div></div>
    </div>
    <div className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2 py-1 text-[7px] sm:text-[9px] tracking-[.16em] uppercase text-[#68704f] shadow">Full website preview</div>
  </div>
);

interface Props {
  lang: Language;
  setLang: (l: Language) => void;
}

const Catalog: React.FC<Props> = ({ lang, setLang }) => {
  const t = T[lang];
  const [templates, setTemplates] = useState<TemplateEntry[] | null>(null);

  useEffect(() => {
    fetch('./templates.json')
      .then(res => res.json())
      .then(setTemplates)
      .catch(() => setTemplates([]));
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F0E6]">
      <div className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <h1
          className="text-xl font-semibold text-[#4A4A4A]"
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
        >
          {t.title}
        </h1>
        <LanguageSwitch current={lang} onChange={setLang} />
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <p className="text-sm text-gray-500 mb-8 text-center">{t.subtitle}</p>

        {templates === null && (
          <p className="text-center text-gray-400">{t.loading}</p>
        )}

        {templates !== null && templates.length === 0 && (
          <p className="text-center text-gray-400">{t.empty}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {templates?.map(tpl => (
            <div key={tpl.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                {tpl.id === "secret_garden" ? <SecretGardenThumbnail /> : <img src={tpl.previewImage} alt={tpl.name[lang] || tpl.name.en} className="w-full h-full object-cover" />}
                {tpl.isDefault && <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#52634F] shadow-sm">{t.defaultLabel}</span>}
              </div>
              <div className="p-5">
                <h2 className="text-lg font-semibold text-[#4A4A4A] mb-1">{tpl.name[lang] || tpl.name.en}</h2>
                <p className="text-sm text-gray-500 mb-4">{tpl.description[lang] || tpl.description.en}</p>
                <a
                  href={`?mode=preview&template=${tpl.id}`}
                  className="inline-block w-full text-center bg-[#C5A059] text-white rounded-lg py-3 font-medium hover:bg-[#b8904a] transition-colors"
                >
                  {t.useThis}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Catalog;
