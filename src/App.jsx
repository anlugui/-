import React, { useEffect, useRef, useState } from 'react'

const capabilities = [
  ['01', '产品策略', '从用户问题、业务目标和约束条件出发，拆解需求优先级，形成可验证的产品路径。'],
  ['02', '数据分析', '用埋点、漏斗和用户路径定位问题，让产品判断有证据，也能持续复盘。'],
  ['03', 'AI 产品', '理解 LLM、Prompt 与多模态交互，关注能力边界，也关注真实体验里的信任感。'],
  ['04', 'Vibe Coding', '借助 AI 快速把想法变成可体验、可讨论、可迭代的产品原型。'],
]

const photos = [
  ['/images/forest.jpg', '绿野'],
  ['/images/portrait.jpg', '在场'],
  ['/images/shore.jpg', '海岸'],
  ['/images/lake.jpg', '湖心'],
  ['/images/campus.jpg', '树影'],
]

const growthStreams = [
  {
    label: '01 / POPUP RETENTION',
    title: '弹窗分析与主流程挽留',
    text: '围绕用户取消支付、选品页返回等流失节点，拆解弹窗曝光、收下、下单与支付链路，设计赠券挽留策略，并通过埋点验证转化提升。',
    metrics: ['曝光率 61.03%', '挽留率 19.69%', '转化率 +14.28%'],
    image: '/images/growth-popup.png',
    images: [
      { src: '/images/growth-popup-coupon-v2.png', label: '优惠券弹窗方案', variant: 'phone' },
      { src: '/images/growth-popup.png', label: '主流程挽留逻辑' },
    ],
    role: '负责流失节点拆解、挽留策略设计、弹窗规则梳理与埋点复盘。',
    work: ['取消支付 / 返回离开两类场景拆解', '赠券弹窗触发规则与优先级梳理', '曝光、收下、下单、支付数据复盘'],
    output: '输出挽留流程图、弹窗策略说明、埋点口径与后续分层挽留计划。',
  },
  {
    label: '02 / TRADE-IN FLOW',
    title: '非我司以旧换新',
    text: '围绕非我司 ETC 用户换新场景，梳理旧设备估价、优惠券发放、订单支付和重新估价链路，让用户更清楚地理解“旧设备抵扣 + 新设备办理”的完整路径。',
    metrics: [],
    image: '/images/growth-tradein-flow.png',
    images: [
      { src: '/images/growth-tradein-flow.png', label: '估价流程主链路' },
      { src: '/images/growth-tradein-phone.png', label: '以旧换新页面状态' },
    ],
    role: '参与以旧换新估价流程优化，聚焦估价结果、优惠券和支付链路的承接。',
    work: ['梳理旧设备估价与换新流程', '补充优惠券发放和使用规则', '优化订单页、待支付页和重新估价状态'],
    output: '输出估价流程图、页面状态说明、券使用逻辑和异常状态处理规则。',
  },
  {
    label: '03 / FREE PROJECT',
    title: '免费 ETC 分享裂变',
    text: '以免费 ETC 资格为核心激励，设计邀请者与受邀者双链路：分享进度、达标领取、互斥校验、后台活动配置，提前为免费政策积累新流量。',
    metrics: [],
    image: '/images/growth-free-project.png',
    images: [
      { src: '/images/growth-free-project.png', label: '分享裂变全链路' },
    ],
    role: '参与免费 ETC 分享裂变活动设计，连接前端分享链路和后台活动配置。',
    work: ['设计邀请者达标领取路径', '梳理受邀者助力和身份互斥校验', '补充活动上下线、参与记录与绑定记录配置'],
    output: '输出分享裂变流程、状态规则、后台配置说明与拉新效果复盘。',
  },
]

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible')
        })
      },
      { threshold: 0.12 },
    )
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}

function Arrow() {
  return <span className="round-arrow" aria-hidden="true">→</span>
}

function IntroCurtain() {
  return (
    <div className="intro-curtain" aria-hidden="true">
      <div className="intro-curtain-copy">
        <span>欢迎来到我的世界</span>
        <i />
      </div>
    </div>
  )
}

function NorthStar() {
  const [activeNode, setActiveNode] = useState(-1)
  const [litNodes, setLitNodes] = useState(() => new Set([0]))
  const nodes = [
    [31, 148], [67, 123], [105, 106], [139, 82],
    [184, 82], [207, 126], [161, 150],
  ]
  const links = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [4, 5], [5, 6], [6, 3],
  ]

  const lightNode = index => {
    setActiveNode(index)
    setLitNodes(previous => {
      const next = new Set(previous)
      next.add(index)
      links.forEach(([from, to]) => {
        if (from === index) next.add(to)
        if (to === index) next.add(from)
      })
      return next
    })
  }

  return (
    <div className="north-star" onPointerLeave={() => setActiveNode(-1)} aria-label="互动北极星星座">
      <svg viewBox="0 0 250 230" role="img">
        <g className="constellation-lines">
          {links.map(([from, to], index) => (
            <line
              key={index}
              x1={nodes[from][0]}
              y1={nodes[from][1]}
              x2={nodes[to][0]}
              y2={nodes[to][1]}
              className={litNodes.has(from) && litNodes.has(to) ? 'lit' : ''}
            />
          ))}
          <line className={litNodes.has(4) ? 'guide-line lit' : 'guide-line'} x1="184" y1="82" x2="233" y2="48" />
          <line className={litNodes.has(5) ? 'guide-line lit' : 'guide-line'} x1="207" y1="126" x2="244" y2="132" />
        </g>
        <g className="constellation-nodes">
          {nodes.map(([x, y], index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r={index === 3 || index === 4 ? 4.2 : index === 0 ? 3.4 : 3.1}
              className={`${litNodes.has(index) ? 'lit' : ''} ${activeNode === index ? 'active' : ''}`}
              onPointerEnter={() => lightNode(index)}
            />
          ))}
        </g>
      </svg>
      <span>POLARIS</span>
    </div>
  )
}

function BrowserMockup() {
  return (
    <div className="browser-mockup">
      <div className="browser-bar">
        <span /><span /><span />
        <div>etc-assistant / growth-lab</div>
      </div>
      <div className="dashboard">
        <aside>
          <b>ETC</b>
          <span className="active">增长总览</span>
          <span>弹窗挽留</span>
          <span>注销新办</span>
          <span>免费裂变</span>
        </aside>
        <div className="dash-main">
          <div className="dash-heading"><span>增长策略看板</span><small>3 条业务链路</small></div>
          <div className="dash-metrics">
            <div><small>弹窗曝光率</small><b>61.03%</b><i>收下率 37.47%</i></div>
            <div><small>注销新办 GMV</small><b>+11.2%</b><i>灰测全量对比</i></div>
            <div><small>裂变参与率</small><b>87.78%</b><i>拉新率 +33.76%</i></div>
          </div>
          <div className="chart-panel">
            <div className="chart-copy"><small>核心漏斗</small><b>从流失点到转化</b></div>
            <div className="bar-chart">
              {[44, 57, 49, 72, 63, 80, 76, 91, 84, 96, 88, 100].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
            </div>
          </div>
          <div className="growth-flow">
            <span><b>弹窗挽留</b><i>取消支付 / 返回离开</i></span>
            <span><b>注销新办</b><i>非我司 ETC 用户承接</i></span>
            <span><b>免费项目</b><i>分享达标领取资格</i></span>
          </div>
        </div>
      </div>
    </div>
  )
}

function GrowthShowcase() {
  const [activeProject, setActiveProject] = useState(0)
  const [zoomImage, setZoomImage] = useState(null)
  const project = growthStreams[activeProject]
  const projectImages = project.images || [{ src: project.image, label: project.title }]

  return (
    <>
      <div className="growth-showcase" aria-label="增长产品项目详情">
        <div className="growth-showcase-head">
          <span>{project.label}</span>
          <b>{project.title}</b>
        </div>
        <div className="growth-detail">
          <div className={`growth-preview-grid image-count-${projectImages.length}`}>
            {projectImages.map(image => (
              <button className={`growth-preview ${image.variant === 'phone' ? 'phone-preview' : ''}`} key={image.src} type="button" onClick={() => setZoomImage(image)}>
                <img src={image.src} alt={image.label} />
                <span>{image.label}</span>
              </button>
            ))}
          </div>
          <aside className="growth-info">
            <small>PROJECT ROLE</small>
            <h4>{project.title}</h4>
            <p>{project.role}</p>
            <div className="growth-info-list">
              {project.work.map(item => <span key={item}>{item}</span>)}
            </div>
            <div className="growth-output">
              <b>产出</b>
              <p>{project.output}</p>
            </div>
            {project.metrics.length > 0 && (
              <div className="growth-info-metrics">
                {project.metrics.map(metric => <i key={metric}>{metric}</i>)}
              </div>
            )}
          </aside>
        </div>
        <div className="growth-tabs" role="tablist" aria-label="切换增长项目">
          {growthStreams.map((stream, index) => (
            <button className={activeProject === index ? 'active' : ''} key={stream.label} onClick={() => setActiveProject(index)} type="button">
              <small>{stream.label}</small>
              <b>{stream.title}</b>
            </button>
          ))}
        </div>
      </div>
      {zoomImage && (
        <div className="image-lightbox" role="dialog" aria-modal="true" aria-label={zoomImage.label} onClick={() => setZoomImage(null)}>
          <button type="button" onClick={() => setZoomImage(null)}>×</button>
          <figure onClick={event => event.stopPropagation()}>
            <img src={zoomImage.src} alt={zoomImage.label} />
            <figcaption>{zoomImage.label}</figcaption>
          </figure>
        </div>
      )}
    </>
  )
}

function PhoneMockup() {
  return (
    <div className="ai-stage">
      <div className="prompt-window">
        <div className="prompt-head"><span>System Prompt</span><i>LIVE</i></div>
        <p><b># Role</b><br />你是一个温柔、简短、始终保持角色一致的儿童陪伴伙伴。</p>
        <p><b># Response Rules</b><br />回答不超过 3 句话 · 优先确认孩子意图 · 避免说教</p>
        <div className="prompt-line"><i /> context grounded</div>
        <div className="prompt-line"><i /> persona aligned</div>
      </div>
      <div className="phone">
        <div className="phone-top"><span>9:41</span><i /></div>
        <div className="bot-face"><i /><i /><b>⌁</b></div>
        <small>正在听你说...</small>
        <div className="wave">{[18, 35, 24, 46, 30, 56, 38, 26, 44, 20].map((h, i) => <i key={i} style={{ height: h }} />)}</div>
        <div className="bubble">我听见啦。你想先听故事，还是和我玩一个猜谜游戏？</div>
      </div>
      <div className="ai-result"><small>体验问题退货率</small><b>&lt; 5%</b><span>ASR · RESPONSE · PERSONA</span></div>
    </div>
  )
}

function HmmMockup() {
  const words = ['按步就班', '按部就班', '暗部就班']
  return (
    <div className="hmm-stage">
      <div className="code-card">
        <div><span>01</span> 输入待纠错熟语</div>
        <div><span>02</span> 构建候选观测序列</div>
        <div><span>03</span> HMM 概率推断</div>
        <div><span>04</span> 输出最优结果</div>
      </div>
      <figure className="hmm-figure">
        <img src="/images/hmm-implementation.png" alt="基于 HMM 模型的汉语熟语智能纠错方法实施方案" />
        <figcaption>HMM MODELING FLOW / FIG.03</figcaption>
      </figure>
      <div className="correction-card">
        <small>IDIOM CORRECTION / LIVE DEMO</small>
        <p>请输入你想检查的成语</p>
        <div className="input-word">按步就班 <button>开始纠错 →</button></div>
        <div className="suggestions">
          {words.map((word, i) => <span className={i === 1 ? 'correct' : ''} key={word}>{word}<b>{i === 1 ? '96.5%' : `${18 - i * 4}.2%`}</b></span>)}
        </div>
      </div>
      <div className="model-nodes">
        <i>语料</i><span>→</span><i>混淆矩阵</i><span>→</span><i>HMM</i><span>→</span><i>结果</i>
      </div>
    </div>
  )
}

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeInternship, setActiveInternship] = useState(0)
  const heroRef = useRef(null)
  useReveal()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    const onPointer = event => {
      if (!heroRef.current) return
      heroRef.current.style.setProperty('--mx', `${event.clientX}px`)
      heroRef.current.style.setProperty('--my', `${event.clientY}px`)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    window.addEventListener('pointermove', onPointer)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])

  useEffect(() => {
    const items = document.querySelectorAll('.journey-item')
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveInternship(Number(entry.target.dataset.internship))
        })
      },
      { threshold: 0.42 },
    )
    items.forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <IntroCurtain />
      <nav className={scrolled ? 'nav nav-scrolled' : 'nav'}>
        <a className="logo" href="#home">ANLU<span>·</span></a>
        <div className="nav-center">
          <a href="#work">实习</a><a href="#about">关于</a><a href="#visual">摄影</a>
        </div>
        <a className="nav-cta" href="mailto:13750430429@163.com">联系我<Arrow /></a>
      </nav>

      <section className="hero" id="home" ref={heroRef}>
        <div className="hero-paper" />
        <div className="sky-grain" />
        <div className="stars" aria-hidden="true">
          {Array.from({ length: 192 }, (_, index) => (
            <i
              key={index}
              style={{
                '--x': `${(index * 37) % 97}%`,
                '--y': `${(index * 61) % 91}%`,
                '--s': `${index % 7 === 0 ? 6 : index % 3 === 0 ? 3 : 2}px`,
                '--d': `${3 + (index % 6)}s`,
                '--delay': `${-(index % 8)}s`,
              }}
            />
          ))}
        </div>
        <NorthStar />
        <div className="hero-shell">
          <div className="hero-side left">SHANTOU UNIVERSITY<br />MASTER · 2027</div>
          <p className="hero-pill">PRODUCT · AI · VIBE CODING</p>
          <h1>
            <span className="hero-name-en">GUI ANLU</span>
            <span className="hero-name-cn-sub">桂安露</span>
          </h1>
          <p className="hero-intro">在产品、技术与人的真实感受之间，<br />寻找清晰、安静而有力量的答案。</p>
          <div className="hero-actions">
            <a href="#work">查看项目 <Arrow /></a>
            <a href="#about">认识我</a>
          </div>
          <div className="hero-side right">向下探索<br />↓</div>
        </div>
        <p className="hero-caption">PRODUCT MANAGER · AI EXPLORER · PHOTOGRAPHER</p>
      </section>

      <section className="intro section-shell" id="about">
        <div className="section-label" data-reveal><span>01</span>PROFILE</div>
        <div className="intro-layout">
          <p className="intro-lead" data-reveal>
            我喜欢在产品实习中思考：<br />
            一个页面如何做得更好，<br />
            如何在不打扰交互的过程中，<br />
            <strong>让产品效益最大化。</strong>
          </p>
          <div className="intro-copy" data-reveal>
            <h2>我更在意一个想法能否从洞察出发，经过设计与技术，最终成为真实可用的产品。</h2>
            <p>两段产品实习让我分别走进增长转化与 AI 语音交互；通信工程背景让我能和技术深入协作；而 Vibe Coding 让我拥有把想法迅速做出来的能力。</p>
          </div>
        </div>
        <div className="profile-strip" data-reveal>
          <div><small>EDUCATION</small><b>汕头大学 · 硕士</b><span>通信工程 / 2024-2027</span></div>
          <div><small>FOCUS</small><b>AI × 产品 × 增长</b><span>从问题到可用原型</span></div>
          <div><small>EXPERIENCE</small><b>2 段产品实习</b><span>AI 产品 / 增长产品</span></div>
          <div><small>CONTACT</small><b>13750430429</b><span>13750430429@163.com</span></div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-shell">
          <div className="work-heading" data-reveal>
            <div className="section-label light"><span>02</span>INTERNSHIP EXPERIENCE</div>
            <h2>实习不是经历的堆叠，<br />而是一套<i>解决问题的证据。</i></h2>
          </div>

          <div className="internship-layout">
            <aside className="internship-progress">
              <span className="progress-caption">INTERNSHIP<br />JOURNEY</span>
              <div className="progress-track">
                <i style={{ height: activeInternship === 0 ? '14%' : activeInternship === 1 ? '58%' : '100%' }} />
                <button className={activeInternship === 0 ? 'active' : ''} onClick={() => document.querySelector('[data-internship="0"]')?.scrollIntoView({ behavior: 'smooth' })}>
                  <b>01</b><span>增长产品</span><small>2026</small>
                </button>
                <button className={activeInternship === 1 ? 'active' : ''} onClick={() => document.querySelector('[data-internship="1"]')?.scrollIntoView({ behavior: 'smooth' })}>
                  <b>02</b><span>AI 产品</span><small>2025</small>
                </button>
                <button className={activeInternship === 2 ? 'active' : ''} onClick={() => document.querySelector('[data-internship="2"]')?.scrollIntoView({ behavior: 'smooth' })}>
                  <b>03</b><span>纠错系统</span><small>AI PRACTICE</small>
                </button>
              </div>
            </aside>

            <div className="internship-cases">
              <article className="case case-growth internship-item journey-item" data-internship="0" data-reveal>
                <div className="case-meta"><span>01 / GROWTH PRODUCT</span><span>安徽驿路微行 · 2026.01-至今</span></div>
                <div className="case-copy">
                  <h3>ETC 助手<br />增长产品组合</h3>
                  <p>从商详主流程挽留、注销新办承接到免费 ETC 分享裂变，围绕“流失拦截、弱转化承接、新流量获取”三个场景，完成策略拆解、原型 PRD、埋点设计与上线复盘。</p>
                  <div className="case-tags"><span>弹窗分析</span><span>以旧换新</span><span>免费项目</span></div>
                  <div className="case-numbers"><div><b>3</b><small>增长子项目</small></div><div><b>2</b><small>交易承接链路</small></div><div><b>1</b><small>裂变拉新实验</small></div></div>
                </div>
                <GrowthShowcase />
                <div className="case-chapters growth-chapters">
                  {growthStreams.map(stream => (
                    <div key={stream.label}>
                      <small>{stream.label}</small>
                      <h4>{stream.title}</h4>
                      <p>{stream.text}</p>
                      <div className="chapter-metrics">
                        {stream.metrics.map(metric => <span key={metric}>{metric}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="case case-ai internship-item journey-item" data-internship="1" data-reveal>
                <div className="case-meta"><span>02 / AI EXPERIENCE</span><span>北京贝陪科技 · 2025.09-2025.12</span></div>
                <div className="case-copy">
                  <h3>儿童陪伴 AI<br />交互体验优化</h3>
                  <p>从日志与退货反馈定位 ASR 抗噪、回复冗长、人设漂移问题，参与 System Prompt 工程化重构与多模态玩法落地。</p>
                  <div className="case-tags"><span>AI 产品</span><span>Prompt Engineering</span><span>体验走查</span></div>
                </div>
                <PhoneMockup />
                <div className="case-chapters">
                  <div><small>01 / DIAGNOSIS</small><h4>语音全链路走查</h4><p>结合用户日志与真实场景，定位嘈杂环境、听不懂和交互中断等核心体验问题。</p></div>
                  <div><small>02 / PROMPT</small><h4>System Prompt 重构</h4><p>优化回复长度、角色一致性与对话策略，减少长篇说教和人设漂移。</p></div>
                  <div><small>03 / OUTCOME</small><h4>体验退货率治理</h4><p>推动测试、验收与上线闭环，将体验问题导致的退货率降低至 5% 以下。</p></div>
                </div>
              </article>
            </div>
          </div>

          <div className="practice-heading" data-reveal><span>03 / AI PRACTICE</span><p>校园项目与技术探索</p></div>
          <article className="case case-hmm practice-case journey-item" data-internship="2" data-reveal>
            <div className="case-meta"><span>03 / AI LAB</span><span>研究生 AI 创新大赛</span></div>
            <div className="case-copy">
              <h3>轻量化汉语熟语<br />智能纠错系统</h3>
              <p>不依赖重型 LLM，基于隐马尔科夫模型完成产品定义、算法选型、原型开发及 4 个公开数据集评测。</p>
              <div className="case-tags"><span>0-1 产品</span><span>技术选型</span><span>MATLAB</span></div>
              <div className="case-numbers"><div><b>96.5%</b><small>平均准确率</small></div><div><b>1,619</b><small>评测样本</small></div></div>
            </div>
            <HmmMockup />
          </article>
        </div>
      </section>

      <section className="capability section-shell">
        <div className="section-label" data-reveal><span>04</span>CAPABILITIES</div>
        <div className="capability-heading" data-reveal><h2>我带来的，不只是工具熟练度。</h2><p>是发现、定义、构建与验证问题的完整能力。</p></div>
        <div className="capability-list">
          {capabilities.map(item => (
            <article key={item[0]} data-reveal>
              <span>{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p><i>→</i>
            </article>
          ))}
        </div>
      </section>

      <section className="vibe-section">
        <div className="section-shell vibe-grid">
          <div data-reveal>
            <div className="section-label light"><span>05</span>VIBE CODING</div>
            <h2>从一句想法，<br />到一个<i>真的能打开</i>的产品。</h2>
            <p>这个网站本身，就是我的一次 Vibe Coding 实践：定义表达目标、组织信息架构、快速开发，再通过真实反馈持续调整。</p>
          </div>
          <div className="vibe-console" data-reveal>
            <div className="console-top"><span>anlu-portfolio / build log</span><i>● LIVE</i></div>
            <p><em>01</em><b>DEFINE</b><span>明确面试官想看到的能力证据</span></p>
            <p><em>02</em><b>DESIGN</b><span>建立分类、节奏与视觉系统</span></p>
            <p><em>03</em><b>BUILD</b><span>React + Vite 实现交互页面</span></p>
            <p><em>04</em><b>ITERATE</b><span>根据真实反馈持续迭代</span></p>
            <div className="console-status"><i /> BUILD SUCCESSFUL <span>00:00:02.6</span></div>
          </div>
        </div>
      </section>

      <section className="visual-section" id="visual">
        <div className="section-shell">
          <div className="visual-heading" data-reveal>
            <div className="section-label light"><span>06</span>VISUAL DIARY</div>
            <h2>摄影是另一种观察方法。</h2>
            <p>它只属于这里，不再替产品项目“假装”成配图。</p>
          </div>
          <div className="photo-rail">
            {photos.map(([src, label], index) => (
              <figure key={src} data-reveal><img src={src} alt={label} /><figcaption>0{index + 1} / {label}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-glow" />
        <div className="section-shell footer-inner">
          <div className="section-label light"><span>07</span>CONTACT</div>
          <p>有一个值得认真解决的问题？</p>
          <h2>Let's make it<br /><i>real.</i></h2>
          <a href="mailto:13750430429@163.com">13750430429@163.com <Arrow /></a>
          <div className="footer-line"><span>桂安露 · 产品经理 / Vibe Coder</span><span>SHANTOU, CHINA</span><span>© 2026</span></div>
        </div>
      </footer>
    </main>
  )
}

export default App
