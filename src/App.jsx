import React, { useState } from "react";
import {
  Trophy,
  Users,
  Zap,
  TrendingUp,
  MonitorCog,
  MessageCircle,
  Send,
  ArrowRight,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";

import {
  FaTelegramPlane,
  FaDiscord,
  FaYoutube,
  FaTiktok,
  FaTwitch,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

const links = {
  telegram: "https://t.me/MontoEsports",
  discord: "https://discord.gg/MontoEsports",
  performance: "#",
};

const content = {
  ru: {
    navAbout: "О нас",
    navPlayers: "Игрокам",
    navPerformance: "Оптимизация",
    navMerch: "Мерч",
    navContacts: "Контакты",
    join: "Вступить",
    badge: "СНГ Фортнайт Организация",
    heroTitle: "Monto Esports — место для игроков, которые хотят расти.",
    heroText:
      "Мы развиваем Fortnite-игроков через комьюнити, медийную поддержку, турниры, тренировки и контент про прогресс.",
    discordBtn: "Вступить в Discord",
    telegramBtn: "Telegram-канал",

    focus: "Главный фокус",
    focusTitle: "Система роста игроков",
    focusItems: [
      "Контент и медийная поддержка",
      "Тренировки, турниры, комьюнити",
      "Денежные вознаграждения",
    ],

    aboutEyebrow: "Что такое Monto",
    aboutTitle: "Не просто тег. Система вокруг игрока.",
    aboutText:
      "Monto строится как киберспортивная экосистема: игроки, контент, комьюнити, турниры и сервисы, которые помогают играть стабильнее.",

    communityTitle: "Комьюнити",
    communityText:
      "Discord и Telegram, где игроки могут находить тиммейтов, следить за новостями и участвовать в активностях.",
    growthTitle: "Рост игроков",
    growthText:
      "Мы объединяем игроков Fortnite, помогаем им развиваться и поддерживаем тех, кто хочет расти в игре и медиа.",
    mediaTitle: "Медиа",
    mediaText:
      "Контент про Fortnite, импрув, игроков Monto, турниры и сильные моменты из комьюнити.",

    playersEyebrow: "Для игроков",
    playersTitle: "Хочешь играть за Monto?",
    playersText:
      "Мы ищем игроков, которые готовы развиваться, играть турниры, делать контент и работать над ошибками.",
    points: [
      "Активность в Fortnite",
      "Желание расти медийно",
      "Готовность к тренировкам и анализу",
      "Денежные вознаграждения за результаты",
    ],

    perfEyebrow: "Monto Performance",
    perfTitle: "Оптимизация ПК для стабильного FPS.",
    perfText:
      "Сервис для игроков, которым важны FPS, задержка, стабильность системы и комфортная игра без лишнего мусора в Windows.",
    perfCards: [
      [
        "Настройка системы",
        "Оптимизация Windows, автозагрузки, фоновых процессов и базовых параметров под игры.",
      ],
      [
        "Стабильность FPS",
        "Цель — не магические +300 FPS, а более стабильный фреймтайм и меньше просадок в файтах.",
      ],
      [
        "Поддержка",
        "Понятная коммуникация: что было сделано, зачем это нужно и как не сломать настройки после оптимизации.",
      ],
    ],

    merchEyebrow: "Merch",
    merchTitle: "Мерч на подходе",
    merchText:
      "Мы работаем над собственной линейкой одежды и аксессуаров для игроков и комьюнити Monto.",
    soon: "Скоро...",

    ctaTitle: "Готов стать частью Monto?",
    ctaText:
      "Вступай в комьюнити, следи за наборами, турнирами, контентом и возможностями для игроков.",
    footer: "© 2026 Monto Esports. Все права защищены.",
  },

  en: {
    navAbout: "About",
    navPlayers: "Players",
    navPerformance: "Performance",
    navMerch: "Merch",
    navContacts: "Contacts",
    join: "Join",
    badge: "CIS Fortnite organization",
    heroTitle: "Monto Esports — a place for players who want to grow.",
    heroText:
      "We develop Fortnite players through community, media support, tournaments, training and content focused on real progress.",
    discordBtn: "Join Discord",
    telegramBtn: "Telegram channel",

    focus: "Current focus",
    focusTitle: "Player Growth System",
    focusItems: [
      "Content and media support",
      "Training, tournaments, community",
      "Cash rewards",
    ],

    aboutEyebrow: "What is Monto",
    aboutTitle: "Not just a tag. A system around the player.",
    aboutText:
      "Monto is built as an esports ecosystem: players, content, community, tournaments and services that help players perform more consistently.",

    communityTitle: "Community",
    communityText:
      "Discord and Telegram where players can find teammates, follow updates and join activities.",
    growthTitle: "Player growth",
    growthText:
      "We bring Fortnite players together, help them improve, and support those who want to grow both in-game and as content creators.",
    mediaTitle: "Media",
    mediaText:
      "Content about Fortnite, improvement, Monto players, tournaments and strong moments from the community.",

    playersEyebrow: "For players",
    playersTitle: "Want to play for Monto?",
    playersText:
      "We are looking for players who are ready to improve, play tournaments, create content and work on mistakes properly.",
    points: [
      "Active in Fortnite",
      "Willing to grow in media",
      "Ready for training and analysis",
      "Cash rewards for results",
    ],

    perfEyebrow: "Monto Performance",
    perfTitle: "PC optimization for stable FPS.",
    perfText:
      "A service for players who care about FPS, latency, system stability and comfortable gameplay without unnecessary Windows clutter.",
    perfCards: [
      [
        "System setup",
        "Optimization of Windows, startup apps, background processes and basic game-related settings.",
      ],
      [
        "FPS stability",
        "The goal is not magic +300 FPS, but more stable frametime and fewer drops in fights.",
      ],
      [
        "Support",
        "Clear communication: what was done, why it matters and how not to break the settings after optimization.",
      ],
    ],

    merchEyebrow: "Merch",
    merchTitle: "Merch is coming",
    merchText:
      "We are working on our own clothing and accessories line for Monto players and the community.",
    soon: "Soon...",

    ctaTitle: "Ready to become part of Monto?",
    ctaText:
      "Join the community, follow tryouts, tournaments, content and opportunities for players.",
    footer: "© 2026 Monto Esports. All rights reserved.",
  },
};

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {text && (
        <p className="mt-4 text-base leading-7 text-zinc-400 md:text-lg">
          {text}
        </p>
      )}
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center shadow-xl shadow-black/20 backdrop-blur">
      <div className="text-3xl font-black text-white">{value}</div>
      <div className="mt-1 text-sm text-zinc-400">{label}</div>
    </div>
  );
}

function Feature({ icon: Icon, title, text }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-white shadow-xl shadow-black/20 backdrop-blur transition hover:-translate-y-1 hover:bg-white/[0.07]">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-300 ring-1 ring-amber-300/20">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-3 leading-7 text-zinc-400">{text}</p>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("ru");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[lang];

  return (
    <main className="min-h-screen overflow-hidden bg-[#05070d] text-white">
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-orange-500/20 blur-[110px]" />
        <div className="absolute bottom-0 right-0 h-[460px] w-[460px] rounded-full bg-yellow-500/15 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:70px_70px] opacity-20" />
      </div>

      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#05070d]/60 backdrop-blur-xl shadow-lg shadow-black/20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/monto-logo.png"
              alt="Monto Esports"
              className="h-10 w-10 object-contain"
            />
            <div>
              <div className="text-lg font-black tracking-wide">MONTO</div>
              <div className="text-xs font-black uppercase tracking-[0.3em] text-zinc-300">
  Esports
</div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
  <a href="#about" className="transition-all duration-200 hover:scale-[1.04] hover:text-white">{t.navAbout}</a>
  <a href="#players" className="transition-all duration-200 hover:scale-[1.04] hover:text-white">{t.navPlayers}</a>
  <a href="#performance" className="transition-all duration-200 hover:scale-[1.04] hover:text-white">{t.navPerformance}</a>
  <a href="#merch" className="transition-all duration-200 hover:scale-[1.04] hover:text-white">{t.navMerch}</a>
  <a href="#contacts" className="transition-all duration-200 hover:scale-[1.04] hover:text-white">{t.navContacts}</a>
</nav>

          <div className="flex items-center gap-3">
            <div className="flex rounded-2xl border border-white/10 bg-white/[0.04] p-1">
              <button
                onClick={() => setLang("ru")}
                className={`rounded-xl px-3 py-2 text-sm font-bold ${
                  lang === "ru"
                    ? "bg-amber-400 text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                RU
              </button>
              <button
                onClick={() => setLang("en")}
                className={`rounded-xl px-3 py-2 text-sm font-bold ${
                  lang === "en"
                    ? "bg-amber-400 text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={links.discord}
  target="_blank"
  rel="noreferrer"
              className="hidden rounded-2xl bg-white px-5 py-3 text-sm font-bold text-black hover:bg-amber-200 md:block"
            >
              {t.join}
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 md:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mx-auto grid max-w-7xl gap-2 px-6 pb-6 md:hidden">
            <a href="#about" className="rounded-2xl bg-white/[0.04] p-4">{t.navAbout}</a>
            <a href="#players" className="rounded-2xl bg-white/[0.04] p-4">{t.navPlayers}</a>
            <a href="#performance" className="rounded-2xl bg-white/[0.04] p-4">{t.navPerformance}</a>
            <a href="#merch" className="rounded-2xl bg-white/[0.04] p-4">{t.navMerch}</a>
            <a href="#contacts" className="rounded-2xl bg-white/[0.04] p-4">{t.navContacts}</a>
          </div>
        )}
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-28 md:grid-cols-[1.1fr_0.9fr] md:pb-28 md:pt-44">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-sm font-medium text-amber-200">
            <Zap size={16} /> {t.badge}
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight text-white md:text-7xl">
            {t.heroTitle}
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 md:text-xl">
            {t.heroText}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            <a
              href={links.telegram}
  target="_blank"
  rel="noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-base font-bold text-white transition-transform duration-200 hover:scale-[1.02] hover:bg-white/10"
            >
              <Send className="mr-2" size={18} /> {t.telegramBtn}
            </a>

            <a
              href={links.discord}
  target="_blank"
  rel="noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-base font-bold text-white transition-transform duration-200 hover:scale-[1.02] hover:bg-white/10"
            >
              {t.discordBtn} <ArrowRight className="ml-2" size={18} />
            </a>
          </div>
        </div>

        <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-orange-950/40 backdrop-blur">
          <div className="rounded-[1.5rem] border border-amber-300/15 bg-[#080b13] p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-500">{t.focus}</p>
                <h3 className="text-2xl font-black">{t.focusTitle}</h3>
              </div>
              <Trophy className="text-amber-300" size={34} />
            </div>

            <div className="space-y-4">
              {t.focusItems.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl bg-white/[0.04] p-4"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-sm font-black text-black">
                    {idx + 1}
                  </div>
                  <span className="font-semibold text-zinc-200">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <Stat value="4K+" label="Telegram" />
              <Stat value="4K+" label="Discord" />
              <Stat value="T3" label="Уровень" />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-32 relative z-10 mx-auto max-w-7xl px-6 py-24">
        <SectionTitle
          eyebrow={t.aboutEyebrow}
          title={t.aboutTitle}
          text={t.aboutText}
        />

        <div className="grid gap-5 md:grid-cols-3">
          <Feature icon={Users} title={t.communityTitle} text={t.communityText} />
          <Feature icon={TrendingUp} title={t.growthTitle} text={t.growthText} />
          <Feature icon={MessageCircle} title={t.mediaTitle} text={t.mediaText} />
        </div>
      </section>

      <section id="players" className="scroll-mt-40 relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-10 rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 shadow-2xl shadow-black/20 backdrop-blur md:grid-cols-2 md:p-10">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">
              {t.playersEyebrow}
            </p>
            <h2 className="text-3xl font-black md:text-5xl">
              {t.playersTitle}
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-400">
              {t.playersText}
            </p>
          </div>

          <div className="space-y-3">
            {t.points.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-black/20 p-4 font-semibold text-zinc-200"
              >
                ✓ {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="performance" className="scroll-mt-32 relative z-10 mx-auto max-w-7xl px-6 py-24">
        <SectionTitle
          eyebrow={t.perfEyebrow}
          title={t.perfTitle}
          text={t.perfText}
        />

        <div className="grid gap-5 md:grid-cols-3">
          <Feature icon={MonitorCog} title={t.perfCards[0][0]} text={t.perfCards[0][1]} />
          <Feature icon={Zap} title={t.perfCards[1][0]} text={t.perfCards[1][1]} />
          <Feature icon={MessageCircle} title={t.perfCards[2][0]} text={t.perfCards[2][1]} />
        </div>
      </section>

      <section id="merch" className="scroll-mt-32 relative z-10 mx-auto max-w-7xl px-6 py-24">
  <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-10 text-center shadow-2xl shadow-black/20 backdrop-blur md:p-14">
    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-400/10 text-amber-300 ring-1 ring-amber-300/20">
      <ShoppingBag size={38} />
    </div>

    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">
      {t.merchEyebrow}
    </p>

    <h2 className="text-4xl font-black md:text-5xl">{t.merchTitle}</h2>

    <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-zinc-400">
      {t.merchText}
    </p>

    <div className="mt-8 inline-flex rounded-full bg-amber-400 px-7 py-3 font-black text-black shadow-lg shadow-orange-500/20">
      {t.soon}
    </div>
  </div>
</section>

<section id="contacts" className="scroll-mt-32 relative z-10 mx-auto max-w-7xl px-6 py-32">
  <div className="rounded-[2rem] border border-amber-300/20 bg-amber-300/10 p-8 text-center shadow-2xl shadow-orange-950/30 md:p-14">
    <h2 className="text-4xl font-black md:text-6xl">{t.ctaTitle}</h2>

    <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
      {t.ctaText}
    </p>

    <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
      <a
        href={links.discord}
        className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-base font-bold text-white transition-transform duration-200 hover:scale-[1.03] hover:bg-white/10"
      >
        <MessageCircle className="mr-2" size={18} /> Discord
      </a>

      <a
        href={links.telegram}
        className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-base font-bold text-white transition-transform duration-200 hover:scale-[1.03] hover:bg-white/10"
      >
        <Send className="mr-2" size={18} /> Telegram
      </a>
    </div>
  </div>
</section>

<footer className="relative z-10 border-t border-white/10 px-6 py-8 text-center text-sm text-zinc-500">
  <div>{t.footer}</div>

<div className="mt-4 flex justify-center gap-6 text-2xl">
  <a
    href="https://t.me/MontoEsports"
    target="_blank"
    rel="noreferrer"
    className="inline-block text-zinc-400 transition-all duration-300 hover:scale-110 hover:text-[#26A5E4]"
  >
    <FaTelegramPlane />
  </a>

  <a
    href="https://discord.gg/MontoEsports"
    target="_blank"
    rel="noreferrer"
    className="inline-block text-zinc-400 transition-all duration-300 hover:scale-110 hover:text-[#5865F2]"
  >
    <FaDiscord />
  </a>

  <a
    href="https://x.com/MontoEsports"
    target="_blank"
    rel="noreferrer"
    className="inline-block text-zinc-400 transition-all duration-300 hover:scale-110 hover:text-white"
  >
    <FaXTwitter />
  </a>

  <a
    href="https://www.youtube.com/@MontoEsports"
    target="_blank"
    rel="noreferrer"
    className="inline-block text-zinc-400 transition-all duration-300 hover:scale-110 hover:text-[#FF0000]"
  >
    <FaYoutube />
  </a>

  <a
    href="https://www.tiktok.com/@MontoEsports"
    target="_blank"
    rel="noreferrer"
    className="inline-block text-zinc-400 transition-all duration-300 hover:scale-110 hover:text-white"
  >
    <FaTiktok />
  </a>

  <a
    href="https://www.twitch.tv/MontoEsports"
    target="_blank"
    rel="noreferrer"
    className="inline-block text-zinc-400 transition-all duration-300 hover:scale-110 hover:text-[#9146FF]"
  >
    <FaTwitch />
  </a>
</div>

  <a
  href="mailto:MontoEsports@gmail.com"
  className="mt-3 inline-block text-zinc-500"
>
  MontoEsports@gmail.com
</a>
</footer>
</main>
);
}