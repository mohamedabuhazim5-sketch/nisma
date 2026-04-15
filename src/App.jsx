import { useEffect, useMemo, useState } from "react";
import "./App.css";

const DISPLAY_NAME = "نسمه";
const SITE_PASSWORD = "nisma";
const SPECIAL_DATE = "2023-04-23T00:00:00";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));

      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

export default function App() {
  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [showLoader, setShowLoader] = useState(true);
  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const content = useMemo(
    () => ({
      heroName: DISPLAY_NAME,
      heroSub: "بحبك يا أغلى حاجة في حياتي وربنا يديمك ليا وتفضلي موجودة جنبي يا روح قلبي ♥️😍",
      heroText:
        "المكان ده معمول مخصوص ليكي يا نسمه، فيه شوية كلام من قلبي، وصور وفيديوهات حلوة، وذكريات ليها معنى كبير عندي. كل حاجة هنا معمولة بحب، عشان أول ما تفتحيه تحسي قد إيه إنتِ غالية وقد إيه وجودك في حياتي فرق معايا بجد.",
      timerTitle: "من 23 / 4 / 2023 لحد دلوقتي",
      timerText:
        "العداد ده بيحسب من اليوم المميز اللي من وقتها وكل حاجة بقت ليها طعم مختلف... ومن ساعتها وإنتِ في قلبي بطريقة ما تتوصفش.",
      cuteText:
        "كل اللي هنا معمول عشانك... عشان تبقي عارفة إنك أجمل حاجة حصلتلي 🤍",
      longMessage:
        "يا نسمه، بحبك بجد، وبحب وجودك، وبحب كل تفصيلة فيكي. يمكن الكلام أوقات ما يطلعش زي ما جوايا، لكن الحقيقة الثابتة إنك أغلى حاجة في حياتي، وإن وجودك جنبي بيفرق معايا جدًا. نفسي دايمًا أشوفك مبسوطة، ومطمنة، وقريبة، ويفضل اللي بينا أجمل وأهدى وأقوى مع كل يوم بيعدي.",
      finalText:
        "وفي الآخر... مهما كتبت ومهما وصفت، مش هعرف أوصل كل اللي جوايا ناحيتك. بس يكفيني إنك تعرفي إنك عندي مش مجرد حد بحبه، لأ... إنتِ حاجة غالية جدًا، ومكانك كبير أوي في قلبي، وربنا يديمك ليا وتفضلي دايمًا جنبي يا روح قلبي ♥️",
    }),
    []
  );

  const mediaItems = useMemo(
    () => [
      {
        id: 1,
        type: "image",
        title: "أحلى صورة",
        src: "/photo1.jpg",
        date: "ذكرى جميلة",
        text: "كل صورة ليكي بتخلي قلبي يهدى ويحس إن الدنيا لسه فيها حاجات حلوة.",
      },
      {
        id: 2,
        type: "image",
        title: "ملامح بحبها",
        src: "/photo2.jpg",
        date: "تفصيلة قريبة",
        text: "في ملامح كده بتطمن... وإنتِ من أكتر الناس اللي وجودهم راحة لقلبـي.",
      },
      {
        id: 3,
        type: "video",
        title: "فيديو مميز 1",
        src: "/video1.mp4",
        date: "لحظة ما تتنسيش",
        text: "الفيديو ده ليه إحساس خاص جدًا... وكل مرة أشوفه بفتكر قد إيه وجودك جميل.",
      },
      {
        id: 4,
        type: "video",
        title: "فيديو مميز 2",
        src: "/video2.mp4",
        date: "ذكرى أقرب",
        text: "في لحظات بتفضل محفورة جوا القلب، والفيديو ده واحد من اللحظات دي.",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "البداية",
        date: "23 / 4 / 2023",
        text: "من هنا بدأ تاريخ جميل جدًا بالنسبالي، ومن هنا بقى في معنى مختلف لأي يوم يعدي.",
      },
      {
        title: "ذكريات كتير",
        date: "بعدها",
        text: "صور، مواقف، مشاعر، وتفاصيل صغيرة بقت عندي كبيرة جدًا لمجرد إنك فيها.",
      },
      {
        title: "وجودك",
        date: "كل يوم",
        text: "وجودك في حياتي مش حاجة عادية... وجودك فرق وبيفرق وهيفضل يفرق.",
      },
      {
        title: "النهارده",
        date: "دلوقتي",
        text: "لسه بنفس الإحساس، ولسه شايفك أغلى حاجة في حياتي وبتمناكي دايمًا جنبي.",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "الاسم", value: DISPLAY_NAME },
      { title: "الباسورد", value: "I love u♥️" },
      { title: "تاريخ العداد", value: "23 / 4 / 2023" },
      { title: "عدد الذكريات", value: "2 صور + 2 فيديو" },
    ],
    []
  );

  const reasons = useMemo(
    () => [
      "وجودك",
      "ضحكتك",
      "ملامحك",
      "صوتك",
      "أسلوبك",
      "قربك",
      "اهتمامك",
      "إنك إنتِ",
    ],
    []
  );

  const loveParagraphs = useMemo(
    () => [
      "أنا عملت الصفحة دي عشانك، عشان كل تفصيلة فيها تقولك قد إيه إنتِ غالية عندي.",
      "في ناس وجودهم بيبقى راحة... وإنتِ بالنسبالي راحة وونس وطمأنينة.",
      "كل صورة وفيديو هنا ليهم معنى، لأنهم مربوطين بيكي إنتِ وبالإحساس الحلو اللي جوايا ليكي.",
      "ربنا يديمك ليا يا نسمه وتفضلي موجودة جنبي دايمًا يا روح قلبي ♥️",
    ],
    []
  );

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date(SPECIAL_DATE);

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playAudio();
  }, [isUnlocked]);

  const handleUnlock = async (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");

      setTimeout(async () => {
        const audio = document.getElementById("loveAudio");
        if (!audio) return;

        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }, 250);
    } else {
      setError(`الباسورد غلط يا ${DISPLAY_NAME} 🤍`);
    }
  };

  const toggleMusic = async () => {
    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-stars" aria-hidden="true">
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
        </div>

        <div className="loader-circle"></div>

        <h1>جارِ تجهيز مفاجأة جميلة جدًا مخصوص لـ {DISPLAY_NAME} 🤍</h1>
        <p className="loader-subtitle">
          شوية حب... وصور وفيديوهات وذكريات من القلب
        </p>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <audio id="loveAudio" loop preload="auto">
          <source src="/love.mp3" type="audio/mpeg" />
        </audio>

        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>✦</span>
          <span>❀</span>
          <span>✿</span>
          <span>✨</span>
          <span>❀</span>
          <span>✦</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/photo1.jpg" alt={DISPLAY_NAME} />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">♥️ رسالة حب مخصوص ليكي</div>

          <h1>اكتبي كلمة السر يا {DISPLAY_NAME}</h1>

          <p className="password-subtext">
            المكان ده معمول عشانك...
            عشان أول ما تفتحيه تشوفي قد إيه إنتِ غالية،
            وقد إيه وجودك في حياتي نعمة كبيرة،
            وقد إيه بحبك يا أغلى حاجة في حياتي.
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتبي كلمة السر هنا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">افتحي المفاجأة ♥️</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio id="loveAudio" loop preload="auto">
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>✦</span>
        <span>❀</span>
        <span>✿</span>
        <span>✨</span>
        <span>❀</span>
        <span>✦</span>
        <span>✿</span>
        <span>✨</span>
      </div>

      <main className="container">
        <section className="opening-note glass">
          <span className="opening-note-badge">🤍 أول ما تفتحي</span>
          <h2>أهلًا يا نسمه...</h2>
          <p>
            بحبك يا أغلى حاجة في حياتي وربنا يديمك ليا وتفضلي موجودة جنبي يا روح قلبي ♥️😍
          </p>
        </section>

        <section className="hero-banner glass">
          <div className="hero-banner-text">
            <span className="small-badge">✨ رسالة حب متكتبة من القلب</span>

            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>

            <TypingText text={content.cuteText} className="typing-line" />
            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الأغنية" : "تشغيل الأغنية"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("counterSection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                كمّلي للنهاية
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/photo1.jpg" alt={DISPLAY_NAME} />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم من تاريخنا</span>
          </div>

          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة شوق</span>
          </div>

          <div className="stat-card glass">
            <strong>{mediaItems.length}</strong>
            <span>ذكريات خاصة</span>
          </div>

          <div className="stat-card glass">
            <strong>♥️</strong>
            <span>أغلى حد</span>
          </div>
        </section>

        <section className="cute-facts-grid">
          {cuteFacts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass">
          <div className="full-cover-image">
            <img src="/photo2.jpg" alt={DISPLAY_NAME} />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">أجمل تاريخ عندي</div>
            <div className="scene-date">23 / 4 / 2023</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="huge-counter-section glass" id="counterSection">
          <span className="small-badge">⏳ عداد الأيام</span>
          <h2>{content.timerTitle}</h2>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-mini-bar giant-music-bar">
            <div className="music-mini-left">
              <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
              <div>
                <strong>وماله - عمرو دياب</strong>
                <small>هتشتغل لو المتصفح سمح</small>
              </div>
            </div>

            <button className="mini-play-btn" onClick={toggleMusic}>
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">💌 كلام مهم</span>
          <h2>الكلام اللي حبيت أوصلهولك</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="extra-love-section">
          {loveParagraphs.map((paragraph, index) => (
            <div className="extra-love-card glass" key={index}>
              <h3>رسالة {index + 1}</h3>
              <p>{paragraph}</p>
            </div>
          ))}
        </section>

        <section className="love-columns">
          <div className="love-column-card glass">
            <h3>حاجات بحبها فيكي</h3>
            <ul>
              {reasons.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>إحساسي ناحيتك</h3>
            <ul>
              <li>راحة</li>
              <li>ونس</li>
              <li>اشتياق</li>
              <li>اهتمام</li>
              <li>حب كبير</li>
              <li>تمسّك بوجودك جنبي</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass">
          <div className="section-head">
            <div>
              <h3>Timeline الحكاية</h3>
              <p>من 23 / 4 / 2023 لحد دلوقتي... وكل يوم ليكي مكان أكبر</p>
            </div>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section glass">
          <div className="section-head slider-head">
            <div>
              <h3>صورتين وفيديوهين... وكل واحدة ليها إحساس</h3>
              <p>ذكريات بسيطة لكن معناها كبير أوي</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {mediaItems.map((item, index) => (
              <button
                key={item.id}
                className="animated-text-card"
                onClick={() => setSelectedMedia(item)}
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="animated-card-image">
                  {item.type === "image" ? (
                    <img src={item.src} alt={item.title} />
                  ) : (
                    <video src={item.src} muted playsInline />
                  )}
                </div>

                <div className="animated-card-body">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="big-quotes-section glass">
          <div className="quote-box">
            “بحبك يا أغلى حاجة في حياتي ♥️”
          </div>
          <div className="quote-box">
            “وجودك جنبي نعمة كبيرة أوي.”
          </div>
          <div className="quote-box">
            “ربنا يديمك ليا وتفضلي دايمًا في حياتي.”
          </div>
          <div className="quote-box">
            “يا روح قلبي... إنتِ عندي حاجة ما تتعوضش.”
          </div>
        </section>

        <section className="gallery-grid-section glass">
          <div className="section-head">
            <div>
              <h3>جاليري {DISPLAY_NAME}</h3>
              <p>كل حاجة هنا معمولة مخصوص ليكي</p>
            </div>
          </div>

          <div className="big-gallery-grid">
            {mediaItems.map((item) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => setSelectedMedia(item)}
              >
                {item.type === "image" ? (
                  <img src={item.src} alt={item.title} />
                ) : (
                  <video src={item.src} muted playsInline />
                )}

                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="extra-love-section">
          <div className="extra-love-card glass">
            <h3>بحبك</h3>
            <p>
              بحبك يا نسمه بجد، وبحب وجودك، وبحب كل حاجة فيكي من غير استثناء.
            </p>
          </div>

          <div className="extra-love-card glass">
            <h3>وجودك</h3>
            <p>
              وجودك في حياتي فرق معايا جدًا، وخلّى لحاجات كتير طعم ومعنى أحلى.
            </p>
          </div>

          <div className="extra-love-card glass">
            <h3>دعوة من قلبي</h3>
            <p>
              ربنا يديمك ليا، ويحفظك، وتفضلي دايمًا قريبة وموجودة جنبي يا روح قلبي ♥️
            </p>
          </div>
        </section>

        <section className="final-cute-section glass">
          <span className="small-badge">🤍 كلمة أخيرة</span>
          <h2>وفي الآخر…</h2>
          <p>{content.finalText}</p>

          <div className="final-promise">
            <p>
              يا نسمه...
              بحبك يا أغلى حاجة في حياتي،
              وربنا يديمك ليا،
              وتفضلي موجودة جنبي،
              يا روح قلبي ♥️😍
            </p>
          </div>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedMedia && (
        <div className="modal" onClick={() => setSelectedMedia(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedMedia(null)}>
              ×
            </button>

            <div className="modal-image">
              {selectedMedia.type === "image" ? (
                <img src={selectedMedia.src} alt={selectedMedia.title} />
              ) : (
                <video
                  src={selectedMedia.src}
                  controls
                  autoPlay
                  playsInline
                  style={{ width: "100%", borderRadius: "20px" }}
                />
              )}
            </div>

            <div className="modal-content">
              <span className="modal-chip">
                {selectedMedia.type === "image" ? "📸 لحظة مختارة" : "🎬 فيديو مختار"}
              </span>
              <small>{selectedMedia.date || "ذكرى جميلة"}</small>
              <h3>{selectedMedia.title}</h3>
              <p>{selectedMedia.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}