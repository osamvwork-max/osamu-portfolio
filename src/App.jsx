import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Film, Sparkles, Bot, Globe2, Wrench, Mail } from "lucide-react";

const works = [
  { title: "福祉施設向け 業務紹介動画", category: "PR Movie / Motion Graphics", description: "サービスの魅力や現場の雰囲気を、わかりやすく伝えるための映像制作。", tag: "映像制作" },
  { title: "ECサイト運用支援", category: "EC Support / Web Operation", description: "長野県のECサイト支援を想定した、改善・更新・導線整理のサポート。", tag: "Web支援" },
  { title: "事務作業の自動化提案", category: "GAS / AI Support", description: "Google Apps ScriptやAIを活用し、日々の手作業を減らす仕組みを提案。", tag: "業務改善" },
  { title: "モーショングラフィック制作", category: "After Effects / Animation", description: "文字・図形・写真を動かし、情報を短時間で伝える映像表現。", tag: "Motion" },
  { title: "HP制作・保守運用", category: "STUDIO / Website", description: "小規模事業者向けのサイト制作、更新、改善、運用サポート。", tag: "Website" },
  { title: "AI活用サポート", category: "AI / Workflow Design", description: "文章作成、情報整理、業務フロー改善など、現場に合わせたAI活用を支援。", tag: "AI Support" },
];

const services = [
  { icon: Film, title: "映像制作", text: "広報動画、サービス紹介、SNS向け動画など、目的に合わせた映像を制作します。" },
  { icon: Sparkles, title: "モーショングラフィック", text: "文字や図形に動きを加え、情報を整理しながら印象に残る映像表現にします。" },
  { icon: Bot, title: "AI・業務自動化支援", text: "AIやGoogle Apps Scriptを活用し、事務作業や情報整理の負担を軽くします。" },
  { icon: Globe2, title: "HP・ECサイト制作支援", text: "STUDIOを使ったWebサイト制作や、ECサイトの改善・保守運用をサポートします。" },
];

const skills = [
  ["After Effects", "映像編集、モーショングラフィック、情報設計"],
  ["STUDIO", "Webサイト制作、更新、保守運用"],
  ["Google Apps Script", "事務作業の自動化、業務効率化"],
  ["AI Support", "文章作成、アイデア整理、業務改善提案"],
  ["Motion Graphics", "テキスト・図形・写真を使った映像表現"],
  ["Web Operation", "HP・ECサイトの運用、改善、導線整理"],
];

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

function SectionTitle({ label, title, description }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }} className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#7a6b52]">{label}</p>
      <h2 className="text-3xl font-semibold tracking-[0.08em] text-[#20201d] md:text-4xl">{title}</h2>
      {description && <p className="mt-5 text-sm leading-7 text-[#66645d] md:text-base">{description}</p>}
    </motion.div>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-[#f7f2e9] text-[#20201d]">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#20201d]/10 bg-[#f7f2e9]/85 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#top" className="text-sm font-semibold tracking-[0.22em]">O.TATEISHI</a>
          <div className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.2em] text-[#55524a] md:flex">
            <a className="transition hover:text-[#1f4d3a]" href="#works">Works</a>
            <a className="transition hover:text-[#1f4d3a]" href="#about">About</a>
            <a className="transition hover:text-[#1f4d3a]" href="#service">Service</a>
            <a className="transition hover:text-[#1f4d3a]" href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <section id="top" className="relative flex min-h-screen items-center overflow-hidden px-5 pt-20 md:px-8">
        <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-[#1f4d3a]/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[#b89b62]/20 blur-3xl" />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.4em] text-[#7a6b52]">Portfolio</p>
            <h1 className="text-5xl font-semibold leading-tight tracking-[0.12em] md:text-7xl lg:text-8xl">OSAMU<br />TATEISHI</h1>
            <p className="mt-4 text-sm tracking-[0.24em] text-[#4c4a43]">立石 治 / たていし おさむ</p>
            <p className="mt-8 max-w-xl text-lg leading-9 text-[#55524a] md:text-xl">
              映像と仕組みで、伝わる仕事をつくる。<br />
              映像制作・モーショングラフィック・AI支援・Web制作を通して、広報と運用を支援します。
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#works" className="inline-flex items-center justify-center rounded-full bg-[#20201d] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1f4d3a]">
                Worksを見る <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>
              <a href="#service" className="inline-flex items-center justify-center rounded-full border border-[#20201d]/20 px-7 py-3 text-sm font-semibold transition hover:border-[#1f4d3a] hover:text-[#1f4d3a]">
                できることを見る
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative">
            <div className="aspect-[4/5] rounded-[2.5rem] border border-[#20201d]/10 bg-[#ebe2d3] p-5 shadow-2xl shadow-[#20201d]/10">
              <div className="flex h-full flex-col justify-between rounded-[2rem] bg-[#fdfaf4] p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#7a6b52]">
                  <span>Motion</span>
                  <span>AI Support</span>
                </div>
                <div className="space-y-5">
                  <div className="h-32 rounded-3xl bg-gradient-to-br from-[#1f4d3a] to-[#c5a86f] opacity-90" />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-28 rounded-3xl bg-[#e2d6c1]" />
                    <div className="h-28 rounded-3xl bg-[#27352d]" />
                  </div>
                </div>
                <div>
                  <p className="text-2xl font-semibold tracking-[0.08em]">Visual & Workflow</p>
                  <p className="mt-3 text-sm leading-7 text-[#66645d]">映像表現と業務改善を組み合わせ、伝えることと続けることを支えます。</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="works" className="bg-[#fffaf1] px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionTitle label="Works" title="制作実績" description="映像制作、Web支援、業務自動化など、目的に合わせて制作・改善・運用をサポートします。" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {works.map((work, index) => (
              <motion.article key={work.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.05 }} className="group overflow-hidden rounded-[2rem] border border-[#20201d]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#20201d]/10">
                <div className="relative aspect-video bg-[#e8dfd0]">
                  <div className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[#1f4d3a] backdrop-blur">{work.tag}</div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#20201d]/80 text-white transition group-hover:scale-110">
                      <ArrowUpRight className="h-6 w-6" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6b52]">{work.category}</p>
                  <h3 className="text-lg font-semibold tracking-[0.04em]">{work.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#66645d]">{work.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }} className="aspect-square rounded-[2.5rem] bg-[#e5dac7] p-6">
            <div className="flex h-full items-center justify-center rounded-[2rem] border border-[#20201d]/10 bg-[#fdfaf4] text-center">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-[#7a6b52]">Profile Image</p>
                <p className="mt-4 text-sm text-[#66645d]">300px × 300px</p>
              </div>
            </div>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#7a6b52]">About</p>
            <h2 className="text-3xl font-semibold tracking-[0.08em] md:text-4xl">立石 治</h2>
            <p className="mt-2 text-sm tracking-[0.18em] text-[#55524a]">たていし おさむ / 映像クリエイター</p>
            <div className="mt-8 space-y-5 text-sm leading-8 text-[#55524a] md:text-base">
              <p>映像制作、モーショングラフィック、AI支援、HP・ECサイト制作や保守運用を行っています。</p>
              <p>見た人に伝わる映像表現と、現場の手間を減らす仕組みづくりを組み合わせ、広報・販売促進・業務改善を支援します。</p>
              <p>福祉業界での業務自動化提案や、長野県のECサイト支援など、制作だけでなく運用面まで見据えたサポートを得意としています。</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="service" className="bg-[#20201d] px-5 py-24 text-white md:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionTitle label="Service" title="できること" description="単発の制作だけでなく、発信・改善・運用まで見据えてサポートします。" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.06 }} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c5a86f]/20 text-[#f1d99c]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold tracking-[0.06em]">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/70">{service.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="skill" className="bg-[#fffaf1] px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionTitle label="Skill" title="スキル" description="映像・Web・自動化を横断し、目的に合わせて必要な形に整理します。" />
          <div className="grid gap-x-12 gap-y-6 md:grid-cols-2">
            {skills.map(([title, text], index) => (
              <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.04 }} className="flex gap-5 border-t border-[#20201d]/10 pt-6">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1f4d3a]/10 text-[#1f4d3a]">
                  <Wrench className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-semibold tracking-[0.05em]">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#66645d]">{text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 py-24 md:px-8 md:py-32">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }} className="mx-auto max-w-4xl rounded-[2.5rem] border border-[#20201d]/10 bg-[#fdfaf4] p-8 text-center shadow-xl shadow-[#20201d]/5 md:p-14">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1f4d3a]/10 text-[#1f4d3a]">
            <Mail className="h-6 w-6" />
          </div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#7a6b52]">Contact</p>
          <h2 className="text-3xl font-semibold tracking-[0.08em] md:text-4xl">お問い合わせ</h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#66645d] md:text-base">
            現在、お問い合わせフォームは準備中です。制作・運用・業務改善のご相談については、公開時にこちらからご連絡いただけるようにします。
          </p>
        </motion.div>
      </section>

      <footer className="border-t border-[#20201d]/10 px-5 py-8 text-center text-xs uppercase tracking-[0.25em] text-[#7a6b52] md:px-8">
        © Osamu Tateishi Portfolio
      </footer>
    </main>
  );
}