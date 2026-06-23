import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'
import BorderGlow from './BorderGlow'
import SideRays from './SideRays'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '2027', label: '视觉传达本科' },
  { value: '2', label: '入选与荣誉' },
  { value: '10+', label: '常用智能工具' },
  { value: '1', label: '设计实习经历' },
]

const projects = [
  {
    title: '大兴林场宣传册',
    type: '品牌画册 / 信息编排',
    year: '2025',
    copy: '为北京市大兴区园林绿化局相关宣传册项目提供设计支持，关注版式节奏、图文层级与机构传播语气。',
    tag: '画册系统',
  },
  {
    title: '书香京城公益广告',
    type: '公益海报 / 创意表达',
    year: '2024',
    copy: '作品入选北京市青少年阅读节・书香京城公益广告征集活动“最佳创意作品”。',
    tag: '入选作品',
  },
  {
    title: '丙午马年生肖复数艺术',
    type: '文化视觉 / 智能实验',
    year: '2026',
    copy: '作品入选中央美术学院国际学院 2026 丙午马年生肖复数艺术大展。',
    tag: '文化视觉',
  },
]

const strengths = [
  {
    title: '品牌视觉',
    text: '从字体、色彩、版式和传播场景出发，建立克制但有识别度的视觉系统。',
  },
  {
    title: '智能创意',
    text: '结合对话、图像与视频生成工具进行概念发散、视觉实验和创意推演。',
  },
  {
    title: '设计执行',
    text: '熟悉图形、图像与排版软件，可完成品牌物料、画册排版与视觉交付。',
  },
  {
    title: '信息编排',
    text: '擅长把复杂内容整理成清晰的视觉层级，让页面兼具秩序、节奏和观看停留。',
  },
]

function App() {
  const rootRef = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined

    const context = gsap.context(() => {
      const select = gsap.utils.selector(rootRef)
      const heroChars = select('.hero-title-char')

      gsap.set(select('.nav-bar'), { y: -26, opacity: 0 })
      gsap.set(select('.hero-media'), {
        clipPath: 'inset(0 100% 0 0)',
        scale: 1.08,
        transformOrigin: 'right center',
      })
      gsap.set(select('.hero-content .eyebrow'), { y: 34, opacity: 0, clipPath: 'inset(0 0 100% 0)' })
      gsap.set(heroChars, {
        yPercent: 128,
        opacity: 0,
        scaleX: 0.54,
        scaleY: 1.34,
        filter: 'blur(5px)',
        transformOrigin: '50% 100%',
      })
      gsap.set(select('.hero-actions'), { y: 38, opacity: 0 })

      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .to(select('.nav-bar'), { y: 0, opacity: 1, duration: 1.15 }, 0.12)
        .to(select('.hero-media'), { clipPath: 'inset(0 0% 0 0)', scale: 1, duration: 1.85 }, 0.22)
        .to(select('.hero-content .eyebrow'), { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.05 }, 0.58)
        .to(
          heroChars,
          {
            yPercent: 0,
            opacity: 1,
            scaleX: 1,
            scaleY: 1,
            filter: 'blur(0px)',
            clearProps: 'filter',
            duration: 1.55,
            stagger: 0.16,
          },
          0.72,
        )
        .to(select('.hero-actions'), { y: 0, opacity: 1, duration: 1.15 }, 1.52)

      const animatedSections = select('.profile-section, .projects-section, .strengths-section, .closing-section')

      animatedSections.forEach((section) => {
        const kicker = section.querySelector('.section-kicker')
        const heading = section.querySelector('h2')
        const cards = section.querySelectorAll('.stat-card, .project-card, .strength-card, .contact-grid > *, .closing-actions a')
        const visuals = section.querySelectorAll('.portrait-panel, .project-visual')

        gsap.set([kicker, heading], { opacity: 0 })
        gsap.set(heading, {
          y: 150,
          scaleX: 0.78,
          filter: 'blur(6px)',
          clipPath: 'inset(0 0 100% 0)',
          transformOrigin: '0% 80%',
        })
        gsap.set(kicker, { y: 34, clipPath: 'inset(0 0 100% 0)' })
        gsap.set(cards, { y: 88, opacity: 0, scale: 0.96, filter: 'blur(4px)' })
        gsap.set(visuals, { clipPath: 'inset(100% 0 0 0)', scale: 1.06, filter: 'blur(4px)' })

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            toggleActions: 'play none none none',
          },
          defaults: { ease: 'expo.out' },
        })

        timeline
          .to(kicker, { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.85 })
          .to(
            heading,
            {
              y: 0,
              opacity: 1,
              scaleX: 1,
              filter: 'blur(0px)',
              clearProps: 'filter',
              clipPath: 'inset(0 0 0% 0)',
              duration: 1.35,
            },
            0.1,
          )
          .to(
            visuals,
            {
              clipPath: 'inset(0% 0 0 0)',
              scale: 1,
              filter: 'blur(0px)',
              clearProps: 'filter',
              duration: 1.45,
              stagger: 0.12,
            },
            0.42,
          )
          .to(
            cards,
            {
              y: 0,
              opacity: 1,
              scale: 1,
              filter: 'blur(0px)',
              clearProps: 'filter',
              duration: 1.18,
              stagger: 0.12,
            },
            0.74,
          )
      })

      select('.project-visual').forEach((visual) => {
        gsap.fromTo(
          visual,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: visual,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        )
      })

      ScrollTrigger.refresh()
    }, rootRef)

    return () => context.revert()
  }, [])

  return (
    <main className="site-shell" ref={rootRef}>
      <section className="hero-section" id="top">
        <nav className="nav-bar" aria-label="主导航">
          <a className="brand-mark" href="#top" aria-label="胡博惟首页">
            胡博惟 作品集
          </a>
          <div className="nav-links">
            <a href="#profile">关于</a>
            <a href="#projects">作品</a>
            <a href="#strengths">能力</a>
          </div>
          <a className="menu-mark" href="#contact" aria-label="联系">
            <span />
            <span />
            <span />
          </a>
        </nav>

        <div className="hero-stage">
          <div className="hero-media" aria-label="柔焦动态背景">
            <video className="hero-video" autoPlay muted loop playsInline poster="/video-poster.svg" preload="metadata">
              <source src="/hero-bg.mp4" type="video/mp4" />
            </video>
            <div className="hero-fallback" aria-hidden="true" />
          </div>

          <div className="hero-content">
            <p className="eyebrow">视觉设计师 / 人工智能设计师 / 品牌设计师</p>
            <h1 aria-label="胡博惟">
              {'胡博惟'.split('').map((char) => (
                <span className="hero-title-char" aria-hidden="true" key={char}>
                  {char}
                </span>
              ))}
            </h1>
            <div className="hero-actions">
              <a href="#projects">查看精选作品</a>
            </div>
          </div>
        </div>
      </section>

      <div className="below-hero-rays" aria-hidden="true">
        <SideRays
          speed={0.55}
          rayColor1="#f2cf8f"
          rayColor2="#74bfd0"
          intensity={0.7}
          spread={1.45}
          origin="top-right"
          tilt={-8}
          saturation={0.95}
          blend={0.62}
          falloff={2.25}
          opacity={0.42}
        />
      </div>

      <section className="profile-section section-frame" id="profile">
        <div className="portrait-panel">
          <div className="portrait-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="portrait-card">
            <div className="portrait-initials">胡</div>
            <p>视觉传达</p>
          </div>
        </div>

        <div className="profile-copy">
          <p className="section-kicker">关于我</p>
          <h2>视觉传达背景，正在把品牌设计和智能创意流程接到一起。</h2>
          <p>
            我是胡博惟，北京工业大学耿丹学院视觉传达本科在读。关注品牌识别、版式系统、公益传播与智能图像生成，
            熟悉图形、图像与排版软件，并持续使用国内外智能工具完成概念发散、视觉实验和内容组织。
          </p>
          <div className="contact-grid" aria-label="联系方式">
            <a href="tel:13607311018">13607311018</a>
            <a href="mailto:2742348640@qq.com">2742348640@qq.com</a>
            <span>男 / 20 岁</span>
            <span>北京</span>
          </div>
          <div className="stats-grid">
            {stats.map((item) => (
              <div className="stat-card" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-section section-frame" id="projects">
        <div className="section-heading">
          <p className="section-kicker">精选项目</p>
          <h2>用大画面呈现作品气质，保留后续替换真实图片的位置。</h2>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <BorderGlow
              animated={false}
              backgroundColor="rgba(255, 255, 255, 0.24)"
              borderRadius={0}
              className="project-card"
              colors={['#f1d5af', '#70bdce', '#e7b7b0']}
              coneSpread={24}
              edgeSensitivity={24}
              fillOpacity={0.22}
              glowColor="190 58 74"
              glowIntensity={0.9}
              glowRadius={34}
              key={project.title}
            >
              <div className={`project-visual visual-${index + 1}`}>
                <div className="visual-label">
                  <span>{project.tag}</span>
                  <strong>{project.year}</strong>
                </div>
              </div>
              <div className="project-info">
                <p>{project.type}</p>
                <h3>{project.title}</h3>
                <span>{project.copy}</span>
              </div>
            </BorderGlow>
          ))}
        </div>
      </section>

      <section className="strengths-section section-frame" id="strengths">
        <div className="section-heading">
          <p className="section-kicker">个人优势</p>
          <h2>能力结构偏向品牌、智能创意、版式和落地执行。</h2>
        </div>
        <div className="strength-grid">
          {strengths.map((item, index) => (
            <article className="strength-card" key={item.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-section" id="contact">
        <div className="closing-inner">
          <p className="section-kicker">联系我</p>
          <h2>一起完成下一个视觉系统。</h2>
          <div className="closing-actions">
            <a href="mailto:2742348640@qq.com">2742348640@qq.com</a>
            <a href="tel:13607311018">13607311018</a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
