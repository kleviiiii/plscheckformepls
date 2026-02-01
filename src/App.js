import { useState, useEffect } from "react";

export default function App() {
  const [noClicks, setNoClicks] = useState(0);
  const [answeredYes, setAnsweredYes] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setTimeout(() => setLoaded(true), 300);
  }, []);

  const handleNoClick = () => {
    setNoClicks((prev) => prev + 1);

    // Move No button to a random position
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 160 - 80;
    setNoPos({ x, y });
  };

  const handleYesClick = () => {
    setAnsweredYes(true);
  };

  const yesSize = 18 + noClicks * 4;

  if (answeredYes) {
    return (
      <div style={styles.container} className="fadeIn">
        {/* Celebration GIF */}
        <img
          src="/celebrate.gif"
          alt="Celebration gif"
          className="yesGif show"
        />

        <div style={styles.card}>
          <h1 style={styles.yay}>YAYY! THEN IT'S A DATE BABE!!</h1>

          <p style={styles.text}>
            This is the official invitation to be my valentine's! &lt;3
            <br />
            <em>
              (If this pops up, make sure imo i-SS babe to ensure the
              invitation!)
            </em>
          </p>

          <p style={styles.text}>
            I'm so glad that you pressed yes, babe! On February 14, I'll make
            sure that the both of us will have fun.
          </p>

          <p style={styles.text}>
            I know that recently it's been harder for us to get together
            especially because of school and our schedules just not lining up
            together. Good thing Saturday ang Valentine's Day, which we both
            have time for hehe.
          </p>

          <p style={styles.text}>
            Your time and presence is all I could ever ask for babe, I want us
            to do something on that day and hopefully you're looking forward to
            it!
          </p>

          <p style={styles.text}>
            By the way babe, what do you think of this hehehe (I WAS INSPIRED TO
            CODE THIS BABE labi na naa koy knowledge magamay and I wanted to use
            it hshs PERO GOSH LISOD JAPUN).. I hope you like it! (,,♡ᵕ♡,,)
          </p>
        </div>

        <style>{css}</style>
      </div>
    );
  }

  return (
    <div style={styles.container} className="fadeIn">
      {/* GIF */}
      <img
        src="/valentine.gif"
        alt="Valentine gif"
        className={`gif ${loaded ? "show" : ""}`}
      />

      <h1 className={`question ${loaded ? "show" : ""}`}>
        SINCE VALENTINE'S DAY IS NEAR BABE! I've been meaning to ask you.. Will
        you be my Valentine? ♡⸜⸝♡
      </h1>

      <div style={styles.buttons}>
        <button
          onClick={handleYesClick}
          style={{
            ...styles.yes,
            fontSize: yesSize,
          }}
        >
          Yes
        </button>

        <button
          onClick={handleNoClick}
          style={{
            ...styles.no,
            transform: `translate(${noPos.x}px, ${noPos.y}px)`,
          }}
        >
          No
        </button>
      </div>

      <style>{css}</style>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "#fff5f8",
    fontFamily: "Poppins, sans-serif",
    textAlign: "center",
  },
  gif: {
    width: "220px",
    marginBottom: "24px",
    borderRadius: "16px",
  },
  buttons: {
    position: "relative",
    display: "flex",
    gap: "20px",
    marginTop: "24px",
  },
  yes: {
    padding: "14px 36px",
    backgroundColor: "#e64980",
    color: "#fff",
    border: "none",
    borderRadius: "14px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  no: {
    padding: "14px 36px",
    backgroundColor: "#ffffff",
    border: "2px solid #e64980",
    borderRadius: "14px",
    cursor: "pointer",
    transition: "transform 0.3s ease",
  },
  card: {
    maxWidth: "600px",
    background: "#ffffff",
    padding: "32px",
    borderRadius: "20px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
  },
  yay: {
    color: "#e64980",
    marginBottom: "20px",
  },
  text: {
    fontSize: "16px",
    lineHeight: "1.6",
    marginBottom: "14px",
    color: "#444",
  },
};

const css = `
.fadeIn {
  animation: fadeIn 0.8s ease forwards;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.gif {
  opacity: 0;
  transform: scale(0.95);
  transition: all 0.8s ease;
}

.gif.show {
  opacity: 1;
  transform: scale(1);
}

.question {
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.8s ease;
}

.question.show {
  opacity: 1;
  transform: translateY(0);
}
`;
