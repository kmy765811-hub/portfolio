import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowUpRight, 
  Instagram, 
  Mail, 
  Play, 
  Video, 
  Youtube,
  Rss,
  Layers, 
  Palette, 
  Camera,
  ExternalLink,
  ChevronDown,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

/**
 * [ EDITABLE CONTENT AREA ]
 * 이 부분의 텍스트를 수정하여 사이트의 내용을 변경할 수 있습니다.
 */
const SITE_TEXT = {
  brand: "INJEONG",
  email: "injeong114@naver.com",
  hero: {
    title: "Motion & Film Director",
    namePart1: "Yun",
    namePart2: "In-jeong",
    slogan: "찰나의 진심을 프레임에 담아,\n잊히지 않는 감각을 설계합니다."
  },
  profile: {
    subtitle: "Work Context",
    title: "Cinematic Realism\nVisionary.",
    intro: "안녕하세요. 기획의 논리와 편집의 감각을 겸비한 올라운더 크리에이터, 윤인정입니다. 데이터와 전략으로 설계한 단단한 뼈대 위에, 보는 이의 감각을 깨우는 영상미를 더해 시청자들에게 가장 진실한 가치를 전달합니다.",
    tags: ["Commercial", "Docu", "Motion", "Visual Narrative"]
  },
  journey: {
    sectionNum: "[ 02. Professional Journey ]",
    title: "Evolution & Experience.",
    directorLabel: "THE DIRECTOR",
    age: "Age: 24",
    born: "Born: 2003.11.04",
    focusLabel: "Focus & Inquiry",
    focusList: ["Commercial Film", "Music Video", "Brand Identity", "Motion Art"],
    careerTitle: "Career Experience",
    careerHistory: [
      { date: "2025.02 - PRESENT", title: "VIVAGRAPHY", role: "웨딩 영상 촬영 및 편집" },
      { date: "2025.03 - 2026.02", title: "방송콘텐츠제작학과 졸업", role: "동아방송예술대학교 전공심화" },
      { date: "2024.07 - 2024.12", title: "델로스 미디어", role: "KBS 무엇이든 물어보세요 PD" },
      { date: "2022.03 - 2025.02", title: "동아방송예술대학교 방송보도제작과 졸업" },
      { date: "2019.03 - 2022.02", title: "부영여자고등학교 졸업" }
    ]
  },
  services: {
    sectionNum: "[ 03. Service & Skills ]",
    title: "Crafting the\nExperience."
  },
  projects: {
    sectionNum: "[ 04. Showreel & Projects ]",
    title: "See the Real\nMovement.",
    viewAll: "View All Works",
    showreelLabel: "Showreel 2026",
    clickMore: "Click to View More"
  },
  stack: {
    subtitle: "The Arsenal",
    title: "Technical\nPrecision.",
    description: "최신 시네마틱 카메라 장비부터 고성능 워크스테이션까지, 상상을 현실로 만드는 최고의 기술적 동반자들을 운용합니다."
  },
  philosophy: {
    subtitle: "Brand Essence",
    title: "INJEONG: Cinematic\nRealism.",
    quote: "\"모든 영상의 힘은 '공감'에서 나옵니다. 화면 너머의 관객이 그 질감을 그대로 느낄 수 있는 영상을 만듭니다.\""
  },
  social: {
    sectionNum: "[ 05. Social Hub ]",
    title: "Connect &\nInteract.",
    viralTitle: "Viral Highlights",
    visitLink: "Visit Link"
  },
  contact: {
    title: "Let's Make\nSomething\nUnforgettable.",
    softwareHeader: "Software",
    softwareList: "AE PR DR BLENDER",
    equipmentHeader: "Equipment",
    equipmentList: "SONY FX DJI RONIN",
    copyright: "Copyright 2026. Yoon In-jung all rights reserved.",
    archiveLink: "ARCHIVE"
  }
};

const NAV_LINKS = [
  { name: "01. Profile", href: "#profile" },
  { name: "02. Journey", href: "#journey" },
  { name: "03. Services", href: "#services" },
  { name: "04. Projects", href: "#projects" },
  { name: "05. Social Hub", href: "#social" },
  { name: "06. Contact", href: "#contact" },
];

const PROJECTS = [
  {
    title: "동아방송예술대학교 총학생회",
    subtitle: "전시 및 학생회 활동",
    description: "학생들의 복지와 예술적 성장을 위한 다양한 프로젝트를 기획하고 진행하였습니다. 프로젝트를 위해 시도한 것들을 여기에 작성합니다. / 프로젝트를 위해 시도한 것들을 여기에 작성합니다.",
    tags: ["Leadership", "Art Project", "Management"],
    image: "https://picsum.photos/seed/dima/1920/1080?grayscale",
    id: "dima-union"
  },
  {
    title: "20~30대 타겟 오프라인 이벤트 기획",
    subtitle: "Event Planning",
    description: "MZ세대를 타겟으로 한 감각적인 오프라인 이벤트 기획 프로젝트입니다.",
    tags: ["MZ Target", "Event", "Creative"],
    image: "https://picsum.photos/seed/event/1600/900?grayscale",
    url: "https://www.notion.so/20-30-2df3ba2f964e804998e5dc559a477c10?pvs=21",
    id: "event-planning"
  },
  {
    title: "베이비박스 다큐멘터리 제작",
    subtitle: "Documentary Film",
    description: "사회적 메시지를 담은 베이비박스 다큐멘터리 제작 프로젝트입니다.",
    tags: ["Documentary", "Social", "Directing"],
    image: "https://picsum.photos/seed/babybox/1600/900?grayscale",
    url: "https://www.notion.so/2df3ba2f964e81619344c6ccf363c71b?pvs=21",
    id: "babybox"
  },
  {
    title: "천 원의 아침밥 다큐멘터리 제작",
    subtitle: "Documentary Film",
    description: "대학생들의 아침 식사 문화를 조명한 다큐멘터리 제작 프로젝트입니다.",
    tags: ["Youth", "Documentary", "Visual Narrative"],
    image: "https://picsum.photos/seed/breakfast/1200/1600?grayscale",
    url: "https://www.notion.so/2df3ba2f964e81d28582c285f91695d3?pvs=21",
    id: "breakfast"
  },
  {
    title: "새로운 활동을 입력하세요 (01)",
    subtitle: "Category Name",
    description: "진행하신 활동에 대한 상세 설명을 여기에 작성해 주세요. 팝업을 통해 더 자세한 내용을 보여줄 수 있습니다.",
    tags: ["Tag1", "Tag2"],
    image: "https://picsum.photos/seed/activity1/1200/1600?grayscale",
    id: "activity-1"
  },
  {
    title: "새로운 활동을 입력하세요 (02)",
    subtitle: "Category Name",
    description: "진행하신 활동에 대한 상세 설명을 여기에 작성해 주세요.",
    tags: ["Tag1", "Tag2"],
    image: "https://picsum.photos/seed/activity2/1200/1600?grayscale",
    id: "activity-2"
  },
  {
    title: "새로운 활동을 입력하세요 (03)",
    subtitle: "Category Name",
    description: "진행하신 활동에 대한 상세 설명을 여기에 작성해 주세요.",
    tags: ["Tag1", "Tag2"],
    image: "https://picsum.photos/seed/activity3/1200/1600?grayscale",
    id: "activity-3"
  },
  {
    title: "새로운 활동을 입력하세요 (04)",
    subtitle: "Category Name",
    description: "진행하신 활동에 대한 상세 설명을 여기에 작성해 주세요.",
    tags: ["Tag1", "Tag2"],
    image: "https://picsum.photos/seed/activity4/1200/1600?grayscale",
    id: "activity-4"
  },
  {
    title: "새로운 활동을 입력하세요 (05)",
    subtitle: "Category Name",
    description: "진행하신 활동에 대한 상세 설명을 여기에 작성해 주세요.",
    tags: ["Tag1", "Tag2"],
    image: "https://picsum.photos/seed/activity5/1200/1600?grayscale",
    id: "activity-5"
  }
];

const SERVICES = [
  {
    id: "01",
    title: "Commercial Film",
    desc: "브랜드 광고 및 프로모션 영상 기획/제작",
    icon: <Video className="w-5 h-5" />,
    skills: ["Brand Narrative", "Promotion", "Directing"]
  },
  {
    id: "02",
    title: "Cinematography",
    desc: "고해상도 시네마틱 촬영 및 조명 설계",
    icon: <Camera className="w-5 h-5" />,
    skills: ["High-Res Shooting", "Lighting Design", "Sony FX Series"]
  },
  {
    id: "03",
    title: "Post-Production",
    desc: "프리미어, 에프터 이펙트를 활용한 정교한 편집 및 색보정",
    icon: <Layers className="w-5 h-5" />,
    skills: ["Editing", "Color Grading", "DaVinci Resolve"]
  },
  {
    id: "04",
    title: "Motion Graphics",
    desc: "2D/3D 그래픽을 결합한 감각적인 타이포그래피 및 인트로 제작",
    icon: <Palette className="w-5 h-5" />,
    skills: ["2D/3D Animation", "Typography", "Intro Design"]
  }
];

const TOOLS = [
  { name: "Adobe Premiere Pro", level: 95 },
  { name: "After Effects", level: 90 },
  { name: "DaVinci Resolve", level: 85 },
  { name: "Blender", level: 75 },
  { name: "Sony FX Series", level: 98 },
  { name: "DJI Ronin", level: 90 },
];

const SOCIAL_LINKS = [
  {
    name: "YouTube",
    url: "https://youtube.com/@sireal",
    icon: <Youtube className="w-10 h-10" />,
    desc: "Behind the scenes, Cinematic works & Film essays",
    label: "Video Archive"
  },
  {
    name: "Instagram",
    url: "https://instagram.com/sireal_film",
    icon: <Instagram className="w-10 h-10" />,
    desc: "Daily film life, short-form motion and visuals",
    label: "Visual Feed"
  },
  {
    name: "Naver Blog",
    url: "https://blog.naver.com/sireal_lab",
    icon: <Rss className="w-10 h-10" />,
    desc: "Technical deep dives, production logs and reviews",
    label: "Production Log"
  }
];

const VIRAL_HIGHLIGHTS = [
  {
    title: "Cinematic Seoul",
    platform: "YouTube",
    views: "250K+",
    image: "https://picsum.photos/seed/viral1/600/800?grayscale",
    url: "#"
  },
  {
    title: "Motion Identity",
    platform: "Instagram",
    views: "1.2M",
    image: "https://picsum.photos/seed/viral2/600/800?grayscale",
    url: "#"
  },
  {
    title: "Film Essay: Truth",
    platform: "YouTube",
    views: "180K+",
    image: "https://picsum.photos/seed/viral3/600/800?grayscale",
    url: "#"
  },
  {
    title: "Lighting Design",
    platform: "Instagram",
    views: "850K",
    image: "https://picsum.photos/seed/viral4/600/800?grayscale",
    url: "#"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);
  const [selectedService, setSelectedService] = useState<typeof SERVICES[0] | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans bg-black text-text-main selection:bg-accent selection:text-white relative overflow-x-hidden">
      {/* Immersive Atmosphere Background */}
      <div className="atmosphere fixed inset-0 z-[-1] opacity-60" />

      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          scrolled ? "bg-black/80 backdrop-blur-xl border-glass-border py-4" : "bg-transparent border-transparent py-8"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
          <a href="#" className="font-display font-black text-xl tracking-[0.3em] uppercase text-white">
            {SITE_TEXT.brand}
          </a>
          
          <div className="hidden md:flex gap-8">
            {NAV_LINKS.map((link, i) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-[11px] font-medium transition-all uppercase tracking-[0.2em] ${
                  i === 0 ? "text-accent" : "text-text-dim hover:text-white"
                }`}
              >
                {link.name.split(". ")[1] || link.name}
              </a>
            ))}
          </div>

          <button 
            className="md:hidden p-2 text-white" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center space-y-8 p-6"
          >
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-3xl font-display font-bold uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Section: Hero */}
        <section id="hero" className="relative h-screen flex flex-col justify-center overflow-hidden">
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div 
                className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent mb-4 flex items-center gap-2 group"
              >
                {SITE_TEXT.hero.title}
              </div>
              <h1 
                className="text-6xl md:text-8xl lg:text-9xl font-light leading-[0.85] tracking-[-0.03em] text-white mb-8 select-none"
              >
                {SITE_TEXT.hero.namePart1}<br />{SITE_TEXT.hero.namePart2}
              </h1>
              
              <div className="space-y-8 max-w-2xl">
                <blockquote 
                  className="font-serif italic text-xl md:text-2xl text-white border-l-2 border-accent pl-8 leading-relaxed py-2"
                >
                  {SITE_TEXT.hero.slogan.split('\n').map((line, i) => (
                    <span key={i}>{line}{i === 0 && <br />}</span>
                  ))}
                </blockquote>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section: 01. Profile */}
        <section id="profile" className="py-32">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-20 items-start">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-accent mb-8 block">
                  {SITE_TEXT.profile.subtitle}
                </span>
                <h2 className="text-5xl md:text-7xl font-light leading-none tracking-tight mb-10 text-white">
                  {SITE_TEXT.profile.title.split('\n').map((line, i) => (
                    <span key={i}>{line}{i === 0 && <br />}</span>
                  ))}
                </h2>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <p className="text-xl md:text-2xl leading-relaxed text-text-dim">
                  {SITE_TEXT.profile.intro}
                </p>
                <div className="pt-8 flex flex-wrap gap-4">
                  {SITE_TEXT.profile.tags.map(tag => (
                    <span key={tag} className="px-5 py-2 glass-card text-[10px] font-bold tracking-widest text-text-dim hover:text-accent hover:border-accent/30 transition-all cursor-default uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section: 02. Professional Journey */}
        <section id="journey" className="py-32 border-t border-white/10 relative overflow-hidden">
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="max-w-xl mb-24">
              <span className="text-sm font-bold uppercase tracking-widest text-accent mb-6 block font-mono">
                {SITE_TEXT.journey.sectionNum}
              </span>
              <h2 className="text-6xl md:text-8xl font-bold leading-none uppercase tracking-tighter text-white">
                {SITE_TEXT.journey.title.split('\n').map((line, i) => (
                  <span key={i}>{line}{i === 0 && <br />}</span>
                ))}
              </h2>
            </div>

            <div className="grid lg:grid-cols-12 gap-16 items-start">
              {/* Left Column: Personal Context */}
              <div className="lg:col-span-4 space-y-16">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="aspect-[3/4] glass-card overflow-hidden group border-white/10"
                >
                  <img 
                    src="https://picsum.photos/seed/yooninjung_profile/800/1200?grayscale" 
                    alt={SITE_TEXT.hero.namePart1 + ' ' + SITE_TEXT.hero.namePart2}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-8 pt-20 bg-gradient-to-t from-black via-black/80 to-transparent">
                    <h3 className="text-4xl font-bold text-white uppercase tracking-tighter leading-none mb-4 font-display">{SITE_TEXT.journey.directorLabel}</h3>
                    <div className="flex gap-4 text-[10px] font-mono uppercase tracking-widest text-accent font-bold">
                      <span>{SITE_TEXT.journey.age}</span>
                      <span className="w-px h-3 bg-white/20" />
                      <span>{SITE_TEXT.journey.born}</span>
                    </div>
                  </div>
                </motion.div>

                <div className="space-y-8 p-10 glass-card border-white/5 bg-white/2">
                   <h3 className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold">{SITE_TEXT.journey.focusLabel}</h3>
                   <div className="space-y-6">
                      <ul className="text-xs text-text-dim space-y-3 uppercase tracking-widest">
                        {SITE_TEXT.journey.focusList.map(item => <li key={item}>{item}</li>)}
                      </ul>
                      <div className="pt-6 border-t border-white/10">
                        <a href={`mailto:${SITE_TEXT.email}`} className="text-lg text-white hover:text-accent transition-all block truncate">{SITE_TEXT.email}</a>
                      </div>
                   </div>
                </div>
              </div>

              {/* Right Column: Timeline & Education */}
              <div className="lg:col-span-8 space-y-24">
                {/* Career Experience */}
                <div className="space-y-12">
                  <div className="flex items-center gap-6 mb-12">
                    <h3 className="text-xl font-bold uppercase tracking-[0.3em] text-white">{SITE_TEXT.journey.careerTitle}</h3>
                    <div className="h-px flex-grow bg-white/10" />
                  </div>
                  
                  <div className="space-y-12 relative before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-accent/30 pl-10">
                    {SITE_TEXT.journey.careerHistory.map((exp, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="relative group"
                      >
                        <div className="absolute -left-[45px] top-1.5 w-3 h-3 rounded-full bg-black border-2 border-accent group-hover:bg-accent transition-colors shadow-[0_0_10px_rgba(242,125,38,0.5)]" />
                        <span className="text-[10px] font-mono text-accent mb-2 block font-bold tracking-widest">{exp.date}</span>
                        <h4 className="text-2xl font-bold text-white group-hover:text-accent transition-colors tracking-tight uppercase">{exp.title}</h4>
                        <p className="text-text-dim text-sm uppercase tracking-wide mt-2 font-medium">{exp.role}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Section: 03. Service & Skills */}
        <section id="services" className="py-32 border-t border-white/10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
              <div className="max-w-xl">
                <span className="text-sm font-bold uppercase tracking-widest text-white/30 mb-6 block font-mono">
                  {SITE_TEXT.services.sectionNum}
                </span>
                <h2 className="text-5xl md:text-7xl font-bold leading-none uppercase tracking-tighter">
                  {SITE_TEXT.services.title.split('\n').map((line, i) => (
                    <span key={i}>{line}{i === 0 && <br />}</span>
                  ))}
                </h2>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-glass-border border border-glass-border">
              {SERVICES.map((service) => (
                <motion.div 
                  key={service.id}
                  whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                  className="bg-black/40 backdrop-blur-md p-12 flex flex-col h-full cursor-pointer group"
                  onClick={() => setSelectedService(service)}
                >
                  <span className="text-3xl font-display font-light text-white/10 mb-12 group-hover:text-accent/30 transition-colors">
                    {service.id}
                  </span>
                  <div className="mb-6 p-3 w-fit bg-accent text-white rounded-lg group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-light mb-4 uppercase leading-tight tracking-tight text-white group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-text-dim text-sm mb-8 flex-grow group-hover:text-white/70 transition-colors">
                    {service.desc}
                  </p>
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                    Detail View <ArrowUpRight className="w-3 h-3" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: 04. Showreel & Projects */}
        <section id="projects" className="py-32 bg-[#0a0a0a]">
          <div className="container mx-auto px-6 lg:px-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-white/30 mb-6 block font-mono">
                  {SITE_TEXT.projects.sectionNum}
                </span>
                <h2 className="text-5xl md:text-7xl font-bold leading-none uppercase tracking-tighter">
                  {SITE_TEXT.projects.title.split('\n').map((line, i) => (
                    <span key={i}>{line}{i === 0 && <br />}</span>
                  ))}
                </h2>
              </div>
              <a href="https://vimeo.com" className="group flex items-center gap-3 text-sm font-bold uppercase tracking-widest border-b border-white pb-2 transition-all hover:text-white/50 hover:border-white/50">
                {SITE_TEXT.projects.viewAll} <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
              {/* Showreel - Large Card */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-12 group relative overflow-hidden aspect-[16/9] md:aspect-[21/9] glass-card cursor-pointer"
                onClick={() => setSelectedProject(PROJECTS[0])}
              >
                <img 
                  src={PROJECTS[0].image} 
                  alt={PROJECTS[0].title}
                  className="w-full h-full object-cover grayscale opacity-30 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent p-12 flex flex-col justify-end">
                  <span className="text-[10px] letter-spacing-[0.5em] text-white/40 mb-auto uppercase tracking-[0.5em] font-medium flex justify-between">
                    {SITE_TEXT.projects.showreelLabel}
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-accent">{SITE_TEXT.projects.clickMore} <ArrowUpRight className="w-3 h-3" /></span>
                  </span>
                  <div className="flex justify-between items-end mt-12">
                    <div>
                      <h3 className="text-4xl md:text-6xl font-light uppercase tracking-tight text-white mb-4">
                        {PROJECTS[0].title}
                      </h3>
                      <p className="text-text-dim max-w-lg mb-6 text-sm">
                        {PROJECTS[0].description}
                      </p>
                    </div>
                    <div className="hidden md:flex p-6 rounded-full glass-card border-white/20 group-hover:bg-accent group-hover:text-white transition-all transform group-hover:scale-110">
                      <Play fill="currentColor" className="w-8 h-8 ml-1" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Smaller Cards */}
              {PROJECTS.slice(1).map((project, index) => (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="lg:col-span-6 group relative flex justify-between items-end py-8 border-b border-glass-border hover:border-accent/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="flex flex-col">
                    <h3 className="text-xl font-medium text-white mb-2 tracking-tight group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[11px] text-text-dim uppercase tracking-wider">
                      {project.subtitle} / Director & Editor
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-sm font-serif italic text-white/30 group-hover:text-white transition-colors">
                      2025
                    </div>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-accent" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: 04. Technical Stack */}
        <section id="stack" className="py-32">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-3 gap-24">
              <div className="lg:col-span-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-accent mb-6 block">
                  {SITE_TEXT.stack.subtitle}
                </span>
                <h2 className="text-5xl font-light leading-none tracking-tight mb-8 text-white">
                  {SITE_TEXT.stack.title.split('\n').map((line, i) => (
                    <span key={i}>{line}{i === 0 && <br />}</span>
                  ))}
                </h2>
                <p className="text-text-dim leading-relaxed text-lg">
                  {SITE_TEXT.stack.description}
                </p>
              </div>

              <div className="lg:col-span-2 grid sm:grid-cols-2 gap-px bg-glass-border border border-glass-border glass-card overflow-hidden">
                {TOOLS.map((tool) => (
                  <div key={tool.name} className="bg-black/40 p-8 hover:bg-white/5 transition-colors group">
                    <div className="flex justify-between items-end mb-4">
                      <span className="text-[11px] uppercase tracking-widest font-medium text-text-dim group-hover:text-white transition-colors">{tool.name}</span>
                      <span className="text-[10px] font-serif italic text-accent opacity-50">{tool.level}%</span>
                    </div>
                    <div className="h-[2px] w-full bg-white/10">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tool.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-accent"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section: 05. Philosophy */}
        <section id="philosophy" className="py-64 relative overflow-hidden text-center">
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
              viewport={{ once: true }}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-accent mb-12 block">
                {SITE_TEXT.philosophy.subtitle}
              </span>
              <h2 className="text-5xl md:text-8xl font-light tracking-tight leading-[0.9] text-white mb-16">
                {SITE_TEXT.philosophy.title.split('\n').map((line, i) => (
                  <span key={i}>{line}{i === 0 && <br />}</span>
                ))}
              </h2>
              <p className="text-2xl md:text-4xl font-serif italic text-text-dim max-w-4xl mx-auto text-balance leading-relaxed">
                {SITE_TEXT.philosophy.quote}
              </p>
            </motion.div>
          </div>
          {/* Decorative Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none select-none overflow-hidden">
            <span className="absolute top-0 left-0 text-[30rem] font-light leading-none tracking-tighter -rotate-12 -translate-x-1/4 -translate-y-1/4 text-white uppercase">{SITE_TEXT.brand}</span>
          </div>
        </section>

        {/* Section: 05. Social Hub */}
        <section id="social" className="py-32 border-t border-white/10 bg-black/20">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-xl mb-24">
              <span className="text-sm font-bold uppercase tracking-widest text-white/30 mb-6 block font-mono">
                {SITE_TEXT.social.sectionNum}
              </span>
              <h2 className="text-5xl md:text-7xl font-bold leading-none uppercase tracking-tighter text-white">
                {SITE_TEXT.social.title.split('\n').map((line, i) => (
                  <span key={i}>{line}{i === 0 && <br />}</span>
                ))}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {SOCIAL_LINKS.map((link, i) => (
                <motion.a 
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group glass-card p-12 flex flex-col items-center text-center hover:bg-white/5 transition-all border-white/5"
                >
                  <div className="mb-8 text-white group-hover:text-accent group-hover:scale-110 transition-all duration-500">
                    {link.icon}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold mb-4">{link.label}</span>
                  <h3 className="text-3xl font-light text-white mb-6 uppercase tracking-tight">{link.name}</h3>
                  <p className="text-text-dim text-sm leading-relaxed mb-8 flex-grow">
                    {link.desc}
                  </p>
                  <div className="flex items-center gap-3 text-xs uppercase tracking-widest font-bold text-white/40 group-hover:text-white transition-colors">
                    {SITE_TEXT.social.visitLink} <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Viral Highlights Gallery */}
            <div className="mt-32">
              <div className="flex items-center gap-6 mb-12">
                <h3 className="text-xl font-bold uppercase tracking-[0.3em] text-white">{SITE_TEXT.social.viralTitle}</h3>
                <div className="h-px flex-grow bg-white/10" />
              </div>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {VIRAL_HIGHLIGHTS.map((clip, i) => (
                  <motion.a
                    key={i}
                    href={clip.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="group relative aspect-[3/4] glass-card overflow-hidden"
                  >
                    <img 
                      src={clip.image} 
                      alt={clip.title}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent p-6 flex flex-col justify-end">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[9px] uppercase tracking-widest font-bold text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                          {clip.platform}
                        </span>
                        <span className="text-[10px] font-mono text-white/60">
                          {clip.views} Views
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white uppercase tracking-tight group-hover:text-accent transition-colors">
                        {clip.title}
                      </h4>
                    </div>
                    <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Play fill="white" className="w-8 h-8 opacity-60" />
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section: 06. Contact */}
        <footer id="contact" className="py-32 relative overflow-hidden">
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-24 items-end">
              <div>
                <h2 className="text-5xl md:text-7xl font-light uppercase tracking-tighter mb-12 leading-tight text-white">
                  {SITE_TEXT.contact.title.split('\n').map((line, i) => (
                    <span key={i}>{line}{i === SITE_TEXT.contact.title.split('\n').length - 1 ? <span className="text-accent italic"> {line}</span> : <>{line}<br /></>}</span>
                  ))}
                </h2>
                
                <div className="grid grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <label className="text-[9px] uppercase tracking-[0.3em] text-accent block font-bold">{SITE_TEXT.contact.softwareHeader}</label>
                    <div className="text-[11px] text-text-dim tracking-wider">{SITE_TEXT.contact.softwareList}</div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[9px] uppercase tracking-[0.3em] text-accent block font-bold">{SITE_TEXT.contact.equipmentHeader}</label>
                    <div className="text-[11px] text-text-dim tracking-wider">{SITE_TEXT.contact.equipmentList}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end space-y-12">
                <div className="text-right">
                  <a href={`mailto:${SITE_TEXT.email}`} className="text-3xl md:text-5xl font-light text-white hover:text-accent transition-all block mb-4">
                    {SITE_TEXT.email}
                  </a>
                  <div className="flex justify-end gap-6 text-text-dim">
                    <Instagram className="w-5 h-5 hover:text-white transition-colors cursor-pointer" />
                    <Video className="w-5 h-5 hover:text-white transition-colors cursor-pointer" />
                  </div>
                </div>

                <div className="pt-12 border-t border-glass-border w-full flex flex-col md:flex-row justify-between items-center gap-6">
                  <p className="text-[10px] uppercase tracking-widest text-text-dim">{SITE_TEXT.contact.copyright}</p>
                  <div className="flex gap-8 text-[10px] uppercase tracking-widest text-text-dim/50">
                    <a href="#" className="hover:text-white transition-colors">{SITE_TEXT.brand}.CO</a>
                    <a href="#" className="hover:text-white transition-colors">{SITE_TEXT.contact.archiveLink}</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Detail Modals */}
      <AnimatePresence>
        {/* Project Modal */}
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12 lg:p-24 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-6xl max-h-full overflow-y-auto relative p-8 md:p-16 flex flex-col md:flex-row gap-12"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-8 right-8 p-3 glass-card border-white/20 text-white hover:bg-accent hover:border-accent transition-all z-20"
                onClick={() => setSelectedProject(null)}
              >
                <X />
              </button>

              <div className="w-full md:w-1/2">
                <div className="aspect-video glass-card overflow-hidden mb-8 relative group">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play fill="white" className="w-16 h-16" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="aspect-video glass-card overflow-hidden">
                      <img 
                        src={`https://picsum.photos/seed/${selectedProject.id}${i}/800/450?grayscale`} 
                        alt="Process img"
                        className="w-full h-full object-cover transition-all hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <span className="text-[10px] uppercase tracking-[0.5em] text-accent mb-4 font-bold">Project Detail</span>
                <h2 className="text-4xl md:text-6xl font-light text-white mb-6 tracking-tight uppercase leading-tight font-display">
                  {selectedProject.title}
                </h2>
                <p className="text-text-dim text-lg mb-10 leading-relaxed max-w-md">
                  {selectedProject.description} 본 프로젝트는 {selectedProject.subtitle}를 주제로 감각적인 비주얼 스토리텔링을 구현하였습니다. 시청자가 영상의 질감을 직접 느낄 수 있도록 매 순간의 빛과 색을 정교하게 설계했습니다.
                </p>
                <div className="space-y-6">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 block mb-2">Category</span>
                    <p className="text-white font-medium">{selectedProject.subtitle}</p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 block mb-2">Technical Tags</span>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 glass-card text-[9px] uppercase tracking-widest text-text-dim">#{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <button 
                  className="mt-12 py-4 px-8 glass-card border-accent/30 text-accent font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all flex items-center justify-center gap-3 w-fit"
                  onClick={() => {
                    if ((selectedProject as any).url) {
                      window.open((selectedProject as any).url, '_blank');
                    }
                  }}
                >
                  {(selectedProject as any).url ? 'View on Notion' : 'Watch Full Video'} <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Service Modal */}
        {selectedService && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedService(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-2xl relative p-12 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors"
                onClick={() => setSelectedService(null)}
              >
                <X />
              </button>
              <div className="mb-8 p-6 w-fit bg-accent text-white rounded-2xl mx-auto shadow-2xl">
                {selectedService.icon}
              </div>
              <span className="text-[10px] uppercase tracking-[0.6em] text-accent font-bold block mb-4">Service Detail {selectedService.id}</span>
              <h2 className="text-4xl font-light text-white mb-6 uppercase tracking-tight">{selectedService.title}</h2>
              <p className="text-text-dim text-lg mb-10 leading-relaxed italic font-serif">
                "{selectedService.desc}"
              </p>
              <div className="grid grid-cols-2 gap-4 text-left">
                {selectedService.skills.map((skill, i) => (
                  <div key={i} className="p-4 glass-card border-white/5 bg-white/5 flex items-center gap-3 group hover:border-accent/30 transition-all">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span className="text-[11px] uppercase tracking-widest text-white/70 group-hover:text-white">{skill}</span>
                  </div>
                ))}
              </div>
              <button 
                className="mt-12 text-[10px] uppercase tracking-[0.4em] text-white/40 hover:text-accent transition-colors"
                onClick={() => setSelectedService(null)}
              >
                Close Window
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* Profile Detail Modal Removed */}
      </AnimatePresence>

      {/* Aesthetic Accents */}
      <div className="fixed top-1/2 left-6 -translate-y-1/2 hidden xl:block pointer-events-none z-20">
        <span className="text-[10px] font-mono text-white/20 uppercase tracking-[1em] vertical-rl rotate-180">
          Cinematic Excellence / Seoul Korea / 2026
        </span>
      </div>
      
      {/* Scroll to Top */}
      {scrolled && (
        <motion.button 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-12 right-12 z-[100] p-4 glass-card border-white/20 text-white hover:bg-accent hover:border-accent transition-all active:scale-95 shadow-2xl"
        >
          <ArrowUpRight className="w-5 h-5 -rotate-45" />
        </motion.button>
      )}
    </div>
  );
}
