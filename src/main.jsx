import React, {useState} from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const lessons = [
  [
    "Words leave a mark",
    "Something I say in anger can stay with you long after the argument is over. I need to think before I speak.",
  ],

  [
    "Intentions don't erase impact",
    "Even when I didn't mean to hurt you, I understand that the hurt was still real. I need to take responsibility for the impact of my actions.",
  ],

  ["Your feelings are valid",
"I may not always see things the same way, but I can always choose to listen, understand, and respect how you feel.",
  ],



  [
    "Insecurity is mine to work on",
    "My fears, jealousy, and overthinking are my responsibility. They should never become something you have to constantly prove yourself against.",
  ],

  [
    "Your boundaries matter",
    "being uncomfortable or anxious from something doesn't give me right to controlling what you talk about or making  you feel guilty .",
  ],

  
];

const changes = [
  "I’ll respect your space. If you need time away from me, I won’t repeatedly call, message, or pressure you to respond.",
  "I’ll respect your freedom to talking about anyone. I won’t make you feel guilty for talking about someone, question you, or make my insecurities your responsibility.",
  "I’ll think before I speak. When I’m angry, hurt, or emotional, I’ll stop myself before saying words that I know could hurt you.",
  "I’ll stop giving you random timelines and talking about blocking or leaving.",
  "I’ll work on myself. My insecurities, anger, overthinking, and emotional reactions are mine to work on. I won’t expect you to constantly fix or reassure me.",
  "I’ll stop trying to prove my point at the cost of your feelings.",
  
  "Most importantly I want to change not because I’m afraid of losing you.but you deserve to be treated with more patience, respect, understanding, and care than I have shown you at times."
  ,
  
];
function App() {
  const [reveal, setReveal] = useState(false);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({behavior:"smooth"});

  return (
    <main>
      <nav className="nav">
        <button onClick={() => scrollTo("apology")}>My apology</button>
        <button onClick={() => scrollTo("change")}>My promise</button>
        <button onClick={() => scrollTo("final")}>For you</button>
      </nav>

      <section className="hero">
        <div className="glow g1" />
        <div className="glow g2" />
        <div className="hero-inner">
          <span className="eyebrow">A little something I made for you</span>
          <h1>
            For <span>Nandini </span>
          </h1>{" "}
          <p>♡ sharma </p>
          <p className="hero-sub">
            And for the person who feels like home to me ♡ .
          </p>
          <button className="primary" onClick={() => scrollTo("apology")}>
            Read what I couldn't say properly <span>↓</span>
          </button>
          <p className="tiny">
            Take your time. There is no pressure to respond.
          </p>
        </div>
      </section>

      <section id="apology" className="section">
        <div className="section-label">01 · An honest apology</div>
        <div className="two-col">
          <div>
            <h2>I know I hurt you.</h2>
            <p>A lot of things , I said that I didn't truly mean or feel.</p>
            <p>
              But I understand something now:{" "}
              <strong>
                not meaning something doesn't erase the effect it has on another
                person.
              </strong>
            </p>
            <p>
              My words still hurt you. And for that, yaar, I am genuinely sorry.
            </p>
          </div>
          <div className="quote-card">
            <span>“</span>
            <p>
              I am not asking you to forget what happened. I want you to know
              that I understand why it hurt, and I want to become better because
              of it.
            </p>
          </div>
        </div>
      </section>

      <section className="soft-section">
        <div className="section-label">02 · What I understand now</div>
        <h2>Things I should have understood sooner.</h2>
        <div className="cards">
          {lessons.map(([title, text], i) => (
            <article className="card" key={title}>
              <div className="number">0{i + 1}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="change" className="section">
        <div className="section-label">03 · Not just promises</div>
        <div className="two-col">
          <div>
            <h2>What I will change.</h2>
            <p>
              I don't want this apology to be beautiful words followed by the
              same behavior.
            </p>
            <p>I want to work on the things that actually caused the hurt.</p>
          </div>
          <div className="checklist">
            {changes.map((item, i) => (
              <div className="check" key={item}>
                <span>✓</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="promise">
        <div className="promise-inner">
          <div className="section-label">04 · My promise</div>

          <h2>
            I promise I'll think before I speak.
            <br />
            <em>Especially when I'm angry or upset.</em>
          </h2>
          <p>
            I'll be more mindful of my words and how they might affect you. I
            don't want to say things without thinking and hurt you again. I'll
            genuinely work on handling things better and making sure I learn
            from this.
          </p>

          <div className="steps">
            <span>Understand</span>
            <i>→</i>
            <span>Change</span>
            <i>→</i>
            <span>Repeat</span>
            <i>→</i>
            <span>Prove</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="if-back">
          <div className="section-label">05 · I know I messed up.</div>

          <h2>I wish I had handled things differently.</h2>

          <p>I can't take back the things I said.</p>
          <p>
            But I can be more careful next time, listen better, and think about
            how my words might affect you before I say them.
          </p>
          <div className="line">
            I can't change what happened, but I can make sure I don't repeat it.
          </div>
        </div>
      </section>

      <section id="final" className="final">
        <div className="final-inner">
          <div className="heart">♡</div>
          <div className="section-label">0 · One last thing</div>

          <h2>I owe you a genuine apology.</h2>
          <p>Not to justify myself.</p>
          <p>Not to change your feelings.</p>
          <p>
            But to take responsibility for the hurt I caused. I may not have
            intended to hurt you, but I understand now that my intentions don't
            erase the impact of my words.
          </p>

          <button className="primary" onClick={() => setReveal(!reveal)}>
            {reveal ? "Hide message" : "One last thing…"}
          </button>
          {reveal && (
            <div className="reveal">
              <p>I don't need you to answer this.</p>
              <p>
                I just wanted you to know that I'm sorry, I understand, and I'm
                working on becoming better.
              </p>
              <strong>Whatever time you need, take it. 🤍</strong>
            </div>
          )}
          <footer>Made with sincerity · For Nandini Sharma</footer>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
