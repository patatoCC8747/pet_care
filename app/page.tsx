import { BookingForm } from "./components/BookingForm";
import { HeroCarousel } from "./components/HeroCarousel";

const services = [
  {
    icon: "浴",
    title: "舒缓净洗",
    description: "低敏沐浴、耳眼清洁、足底护理、吹干梳理，适合日常清洁和换季维护。",
    price: "¥88起",
    meta: "约 60-90 分钟",
  },
  {
    icon: "剪",
    title: "精修美容",
    description: "包含基础洗护、毛发修剪、局部造型、指甲打磨，适合贵宾、比熊、雪纳瑞等犬种。",
    price: "¥168起",
    meta: "约 120 分钟",
  },
  {
    icon: "护",
    title: "皮毛护理",
    description: "针对干燥、打结、掉毛和敏感皮肤，提供开结、护毛、药浴协助与养护建议。",
    price: "¥128起",
    meta: "按状态评估",
  },
];

const steps = [
  {
    title: "到店评估",
    description: "确认体重、毛结、皮肤、耳道和情绪状态，给出清晰报价。",
  },
  {
    title: "分区洗护",
    description: "使用适配毛质的清洁产品，腹部、脚垫、尾部等区域单独处理。",
  },
  {
    title: "吹干梳理",
    description: "恒温风力分段吹干，减少噪声刺激，同时完成基础梳毛。",
  },
  {
    title: "交付建议",
    description: "反馈皮毛变化、居家护理重点和下次洗护周期。",
  },
];

const reviews = [
  {
    body: "家里小狗怕吹风，美容师一直耐心安抚，洗完毛很蓬松，回家也没有焦躁。",
    name: "陈女士",
    pet: "泰迪 · 精修美容",
  },
  {
    body: "猫咪第一次在外面洗澡，本来很担心。店里提前沟通注意事项，过程很稳。",
    name: "林先生",
    pet: "长毛猫 · 舒缓净洗",
  },
  {
    body: "价格说得很清楚，毛结处理前会先确认。护理建议也实用，不是只推项目。",
    name: "周女士",
    pet: "比熊 · 皮毛护理",
  },
];

function RatingStars() {
  return (
    <div aria-label="五星评价" className="stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg aria-hidden="true" key={index} viewBox="0 0 24 24">
          <path d="m12 3.2 2.6 5.25 5.8.86-4.2 4.08.99 5.76L12 16.42l-5.19 2.73.99-5.76-4.2-4.08 5.8-.86L12 3.2Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header aria-label="主导航" className="topbar">
        <a aria-label="绒绒宠物洗护首页" className="brand" href="#top">
          <span aria-hidden="true" className="brand-mark">
            爪
          </span>
          <span>绒绒宠物洗护</span>
        </a>
        <nav aria-label="页面导航" className="nav">
          <a href="#services">服务</a>
          <a href="#process">流程</a>
          <a href="#reviews">评价</a>
          <a href="#booking">预约</a>
        </nav>
        <a className="btn" href="#booking">
          立即预约
        </a>
      </header>

      <section className="hero" id="top">
        <HeroCarousel />
        <div className="hero-content">
          <span className="eyebrow">低敏洗护 · 独立消毒 · 一宠一巾</span>
          <h1>把每一次洗澡，变成宠物放松的一小时</h1>
          <p>为猫咪和狗狗提供洗澡、修剪、护理、造型与皮毛管理。温柔安抚、透明报价、全程可沟通。</p>
          <div className="hero-actions">
            <a className="btn" href="#booking">
              预约洗护
            </a>
            <a className="btn secondary" href="#services">
              查看套餐
            </a>
          </div>
          <div aria-label="门店数据" className="hero-stats">
            <div className="stat">
              <strong>8年+</strong>
              <span>洗护美容经验</span>
            </div>
            <div className="stat">
              <strong>30分</strong>
              <span>基础健康检查</span>
            </div>
            <div className="stat">
              <strong>4.9分</strong>
              <span>到店顾客评分</span>
            </div>
          </div>
        </div>
      </section>

      <main>
        <section id="services">
          <div className="section-head">
            <h2>洗护套餐</h2>
            <p>按宠物体型、毛量和状态确认最终价格，到店前先沟通需求，避免临时加项。</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article className="card service-card" key={service.title}>
                <div aria-hidden="true" className="icon">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="price">
                  <strong>{service.price}</strong>
                  <span>{service.meta}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="band" id="process">
          <div className="process">
            <div className="process-panel">
              <span className="eyebrow">安心流程</span>
              <h2>先安抚，再洗护，每一步都看得见</h2>
              <p>我们会记录宠物性格、皮肤状态和洗护偏好。对紧张宠物采用慢节奏接触，尽量减少应激。</p>
              <a className="btn" href="#booking">
                安排到店时间
              </a>
            </div>
            <div className="steps">
              {steps.map((step, index) => (
                <article className="step" key={step.title}>
                  <b>{index + 1}</b>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews">
          <div className="section-head">
            <h2>顾客反馈</h2>
            <p>我们更在意宠物离店时的状态：干净、松弛、被认真照顾过。</p>
          </div>
          <div className="reviews">
            {reviews.map((review) => (
              <article className="card review" key={review.name}>
                <RatingStars />
                <p>{review.body}</p>
                <strong>{review.name}</strong>
                <span>{review.pet}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="booking">
          <div className="booking">
            <aside className="card booking-info">
              <span className="eyebrow">今日可约</span>
              <h2>给毛孩子留一个舒服档期</h2>
              <p>提交后我们会在营业时间内联系确认。急单可直接电话咨询。</p>
              <div className="contact-list">
                <div className="contact-item">
                  <span>电话</span>
                  <strong>021-8866 5200</strong>
                </div>
                <div className="contact-item">
                  <span>营业时间</span>
                  <strong>周一至周日 10:00-20:00</strong>
                </div>
                <div className="contact-item">
                  <span>门店地址</span>
                  <strong>深圳市龙岗区坂田三号路（华为荔枝苑东北门附近）</strong>
                </div>
              </div>
            </aside>

            <BookingForm />

            <div aria-label="门店位置地图" className="card store-map">
              <div className="store-map-media">
                <img
                  alt="绒绒宠物洗护位于深圳市龙岗区坂田三号路华为荔枝苑东北门附近的宠物风格地图"
                  src="/assets/bantian-store-map.png"
                />
                <div className="store-map-pin">
                  <strong>绒绒宠物洗护</strong>
                  <span>
                    深圳市龙岗区坂田三号路
                    <br />
                    华为荔枝苑东北门附近
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>© 2026 绒绒宠物洗护</span>
        <span>专业洗护 · 温柔美容 · 透明沟通</span>
      </footer>
    </>
  );
}
