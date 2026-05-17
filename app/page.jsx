"use client";

import { useEffect, useMemo, useState } from "react";

const slides = [
  {
    src: "/assets/space-reception.png",
    alt: "高端宠物洗护店接待与精品零售区概念图",
    caption: "接待与精品零售区：明亮入口、弧形前台、护理产品陈列。",
  },
  {
    src: "/assets/space-grooming.png",
    alt: "高端宠物洗护店透明洗护与美容操作区概念图",
    caption: "透明洗护与美容区：玻璃分区、陶瓷浴池、整洁操作台。",
  },
  {
    src: "/assets/space-lounge.png",
    alt: "高端宠物洗护店宠物休憩与主人休息区概念图",
    caption: "休憩与咨询区：宠物等待、造型沟通、主人轻休息。",
  },
];

const services = [
  {
    icon: "✓",
    title: "基础洁净",
    text: "低敏沐浴、耳眼清洁、脚底剃毛、指甲修剪和肛门腺护理。",
  },
  {
    icon: "●",
    title: "皮毛调理",
    text: "针对掉毛、打结、干燥、油脂重等问题选择对应洗护方案。",
  },
  {
    icon: "✂",
    title: "造型修剪",
    text: "圆脸、泰迪装、清爽短毛、局部精修，保留宠物自然神态。",
  },
  {
    icon: "☁",
    title: "安心烘干",
    text: "分区低噪烘干和手吹结合，按宠物承受度调节温度与风量。",
  },
];

const plans = [
  {
    tag: "日常洁净",
    title: "小型犬 / 猫基础洗",
    amount: "¥98",
    items: ["低敏沐浴与吹干", "耳眼脚底基础护理", "毛况记录与梳理建议"],
  },
  {
    tag: "人气套餐",
    title: "精致洗护 + 皮毛护理",
    amount: "¥168",
    featured: true,
    items: ["基础洗护全流程", "保湿、蓬松或控油护理", "重点开结与浮毛处理"],
  },
  {
    tag: "造型服务",
    title: "洗护 + 全身修剪",
    amount: "¥238",
    items: ["洗护师与造型师双评估", "脸部、身体、尾巴整体造型", "交付照片与下次护理周期"],
  },
];

function getTodayValue() {
  const today = new Date();
  const offsetToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
  return offsetToday.toISOString().slice(0, 10);
}

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [todayValue, setTodayValue] = useState("");
  const [toast, setToast] = useState("");
  const [isPaused, setIsPaused] = useState(false);

  const trackStyle = useMemo(
    () => ({ transform: `translateX(-${currentSlide * 100}%)` }),
    [currentSlide],
  );

  useEffect(() => {
    setTodayValue(getTodayValue());
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  function showSlide(index) {
    setCurrentSlide((index + slides.length) % slides.length);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const owner = data.get("owner") || "主人";
    const service = data.get("service");
    const time = data.get("time");
    setToast(`${owner}，已收到 ${service} 的预约意向，期望时段 ${time}。我们会尽快联系你确认。`);
    form.reset();
    setTodayValue(getTodayValue());
  }

  return (
    <>
      <header className="topbar">
        <nav className="shell nav" aria-label="主导航">
          <a className="brand" href="#top" aria-label="沐爪 PawSpa 首页">
            <span className="brand-mark">♡</span>
            <span>
              沐爪 PawSpa
              <small>宠物洗护 · 皮毛护理 · 造型修剪</small>
            </span>
          </a>
          <div className="nav-links">
            <a href="#services">服务</a>
            <a href="#space">环境</a>
            <a href="#pricing">套餐</a>
            <a href="#booking">预约</a>
            <a className="btn" href="#booking">立即预约</a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="宠物洗护店首屏">
          <div className="shell hero-grid">
            <div>
              <span className="eyebrow">一宠一浴巾 · 独立烘干间 · 温和低敏洗护</span>
              <h1>让毛孩子洗得舒服，也让你接回一只香香的小可爱。</h1>
              <p>
                沐爪 PawSpa 为猫狗提供洗澡、护理、造型修剪、皮毛调理和基础健康观察。透明可视洗护区，按体型和毛况制定流程，减少应激，拒绝流水线。
              </p>
              <div className="hero-actions">
                <a className="btn" href="#booking">预约洗护</a>
                <a className="btn secondary" href="#pricing">查看套餐</a>
              </div>
              <div className="metrics" aria-label="门店数据">
                <div className="metric"><strong>45min</strong><span>小型犬基础洗护起</span></div>
                <div className="metric"><strong>1 对 1</strong><span>专属洗护师跟进</span></div>
                <div className="metric"><strong>8 项</strong><span>入店状态检查</span></div>
              </div>
            </div>

            <aside className="notice" aria-label="今日服务状态">
              <h3>今日可预约时段</h3>
              <div className="notice-row"><span>猫咪安静洗护</span><strong>14:30</strong></div>
              <div className="notice-row"><span>小型犬精致洗护</span><strong>16:00</strong></div>
              <div className="notice-row"><span>造型修剪</span><strong>18:30</strong></div>
              <div className="notice-row"><span>门店电话</span><strong>021-8808-6620</strong></div>
            </aside>
          </div>
        </section>

        <section className="services" id="services">
          <div className="shell">
            <div className="section-head">
              <h2>从洗净到养护，每一步都有明确标准。</h2>
              <p>我们把洗护拆成可被看见的流程：评估、梳理、清洁、吹干、护理和交付建议。</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service" key={service.title}>
                  <div className="icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="gallery-band" id="space">
          <div className="shell">
            <div className="section-head">
              <h2>明亮、干净、可视化的洗护空间。</h2>
              <p>等待区、洗护区和烘干区分离，门店每日消毒，工具按宠物独立清洁。</p>
            </div>
            <div
              className="space-carousel"
              aria-label="店内环境轮播图"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="space-track" style={trackStyle}>
                {slides.map((slide) => (
                  <figure className="space-slide" key={slide.src}>
                    <img src={slide.src} alt={slide.alt} />
                    <figcaption>{slide.caption}</figcaption>
                  </figure>
                ))}
              </div>
              <button className="carousel-control prev" type="button" aria-label="上一张" onClick={() => showSlide(currentSlide - 1)}>‹</button>
              <button className="carousel-control next" type="button" aria-label="下一张" onClick={() => showSlide(currentSlide + 1)}>›</button>
              <div className="carousel-dots" aria-label="轮播图分页">
                {slides.map((slide, index) => (
                  <button
                    className={`carousel-dot${index === currentSlide ? " active" : ""}`}
                    type="button"
                    aria-label={`第 ${index + 1} 张`}
                    onClick={() => showSlide(index)}
                    key={slide.src}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pricing" id="pricing">
          <div className="shell">
            <div className="section-head">
              <h2>清晰的套餐价格，按体型和毛况微调。</h2>
              <p>以下为常见体型参考价，严重打结、长毛加护和特殊造型会提前沟通。</p>
            </div>
            <div className="price-grid">
              {plans.map((plan) => (
                <article className={`price${plan.featured ? " featured" : ""}`} key={plan.title}>
                  <span className="tag">{plan.tag}</span>
                  <h3>{plan.title}</h3>
                  <div className="amount">{plan.amount} <span>起</span></div>
                  <ul>
                    {plan.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="shell">
            <div className="section-head">
              <h2>提前预约，给它留一个不赶时间的洗澡位。</h2>
              <p>提交后门店会根据宠物体型、毛况和时段安排洗护师联系确认。</p>
            </div>
            <div className="booking-layout">
              <div className="booking-info">
                <div className="info-line">
                  <strong>营业时间</strong>
                  <span>周一至周日 10:00 - 21:00</span>
                </div>
                <div className="info-line">
                  <strong>门店地址</strong>
                  <span>上海市徐汇区梧桐路 128 号 1F</span>
                </div>
                <div className="info-line">
                  <strong>安心提示</strong>
                  <span>首次到店请携带疫苗记录；胆小宠物建议避开周末高峰。</span>
                </div>
                <figure className="location-map">
                  <img src="/assets/pawspa-map.png" alt="沐爪 PawSpa 梧桐路 128 号位置地图" />
                  <figcaption>梧桐路 128 号 1F · 到店前可电话确认接送点</figcaption>
                </figure>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="owner">联系人</label>
                  <input id="owner" name="owner" placeholder="例如：林小姐" required />
                </div>
                <div className="field">
                  <label htmlFor="phone">联系电话</label>
                  <input id="phone" name="phone" type="tel" placeholder="手机号码" required />
                </div>
                <div className="field">
                  <label htmlFor="pet">宠物类型</label>
                  <select id="pet" name="pet" defaultValue="小型犬">
                    <option>小型犬</option>
                    <option>中大型犬</option>
                    <option>猫咪</option>
                    <option>其他宠物</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="service">预约项目</label>
                  <select id="service" name="service" defaultValue="基础洁净">
                    <option>基础洁净</option>
                    <option>精致洗护 + 皮毛护理</option>
                    <option>洗护 + 全身修剪</option>
                    <option>到店评估后决定</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="date">期望日期</label>
                  <input id="date" name="date" type="date" min={todayValue} value={todayValue} onChange={(event) => setTodayValue(event.target.value)} required />
                </div>
                <div className="field">
                  <label htmlFor="time">期望时段</label>
                  <select id="time" name="time" defaultValue="10:00 - 12:00">
                    <option>10:00 - 12:00</option>
                    <option>12:00 - 15:00</option>
                    <option>15:00 - 18:00</option>
                    <option>18:00 - 21:00</option>
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="message">宠物情况</label>
                  <textarea id="message" name="message" placeholder="体重、毛长、是否打结、是否怕吹风等" />
                </div>
                <div className="form-actions">
                  <button className="btn" type="submit">提交预约</button>
                  <span className="form-note">预计 30 分钟内电话或微信确认。</span>
                </div>
                <div className={`toast${toast ? " show" : ""}`} role="status" aria-live="polite">{toast}</div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell footer-row">
          <span>© 2026 沐爪 PawSpa 宠物洗护店</span>
          <span>会员储值 · 上门接送 · 生日护理礼</span>
        </div>
      </footer>
    </>
  );
}
