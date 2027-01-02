import React, { useEffect, useRef, useState } from "react";

const MODELS = {
  below: {
    name: "Below-knee leg",
    about: "For limb loss below the knee. Your own knee still does the bending.",
    parts: [
      ["Socket", "The part that holds your limb. We shape it from your own measurements, so your weight is shared comfortably."],
      ["Pylon", "A light metal tube that carries your weight and sets the leg to your height."],
      ["Foot", "It softens each landing and helps push you forward. We choose it for how active you are."],
    ],
  },
  above: {
    name: "Above-knee leg",
    about: "For limb loss above the knee. A knee joint bends and steadies the leg for you.",
    parts: [
      ["Socket", "It holds your thigh securely. This is where a careful fit matters most for comfort."],
      ["Knee", "It bends when you sit and steadies you when you stand. Some knees adjust themselves as you walk."],
      ["Pylon", "A light metal tube between the knee and the foot, set to your height."],
      ["Foot", "It softens each landing and helps push you forward. We choose it for how active you are."],
    ],
  },
  arm: {
    name: "Arm and hand",
    about: "For limb loss below the elbow. The hand can be simple and light, or powered.",
    parts: [
      ["Socket", "It fits closely around your forearm and holds the arm in place without pinching."],
      ["Wrist", "It joins the hand to the arm and lets you turn the hand to the angle you need."],
      ["Hand", "It opens and closes to hold things. Powered hands respond to signals from your own muscles."],
    ],
  },
  brace: {
    name: "Knee brace",
    about: "An orthosis supports the leg you have, after an injury or when the knee feels weak.",
    parts: [
      ["Frame", "A firm shell above and below the knee that keeps the leg in line."],
      ["Hinge", "It moves with your knee and can limit how far it bends while you recover."],
      ["Straps", "They hold the brace snugly. You can tighten or loosen them through the day."],
    ],
  },
};

const PEOPLE = Object.fromEntries(Object.keys(MODELS).map((id) => [id, `/3d/person-${id}.json`]));

// "View in your space": Android opens the .glb in Scene Viewer, iPhones open the .usdz.
const openRoom = (id, phone) => {
  if (phone === "ios") {
    // iPhones open the room view only from a link that holds nothing but an image.
    const a = document.createElement("a");
    a.rel = "ar";
    a.href = `/3d/${id}.usdz`;
    a.appendChild(document.createElement("img"));
    a.click();
    return;
  }
  const file = encodeURIComponent(`${window.location.origin}/3d/${id}.glb`);
  window.location.href = `intent://arvr.google.com/scene-viewer/1.0?file=${file}&mode=ar_preferred#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(window.location.href)};end;`;
};
const phoneWithRoomView = () => {
  if (document.createElement("a").relList?.supports?.("ar")) return "ios";
  return /android/i.test(navigator.userAgent) ? "android" : "";
};

// `model`: which model to open with. `tabs`: let visitors switch between all four.
const ModelViewer = ({ model: first = "below", tabs = false }) => {
  const stage = useRef(null);
  const canvas = useRef(null);
  const view = useRef(null);
  const [kind, setKind] = useState(first);
  const [part, setPart] = useState(0);
  const [worn, setWorn] = useState(true); // on a person, or the device alone
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [space, setSpace] = useState("");
  const shown = useRef({ kind: first, worn: true });
  const model = MODELS[kind];

  // The 3D code and models are large, so fetch them only when this is nearly on screen.
  useEffect(() => {
    setSpace(phoneWithRoomView());
    let gone = false;
    const start = async () => {
      setBusy(true);
      try {
        const { mount } = await import("../viewer/viewer");
        if (gone) return;
        const now = shown.current;
        view.current = mount(stage.current, canvas.current, {
          model: now.kind,
          who: now.worn,
          people: PEOPLE,
          busy: setBusy,
          nobody: () => setWorn(false),
        });
        if (!view.current) throw new Error("no WebGL");
      } catch {
        if (!gone) {
          setFailed(true);
          setBusy(false);
        }
      }
    };
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        // Let the page finish loading first.
        if (document.readyState === "complete") start();
        else window.addEventListener("load", start, { once: true });
      },
      { rootMargin: "300px" },
    );
    near.observe(stage.current);
    return () => {
      gone = true;
      near.disconnect();
      window.removeEventListener("load", start);
      view.current?.dispose();
      view.current = null;
    };
  }, []);

  useEffect(() => {
    if (shown.current.kind === kind && shown.current.worn === worn) return;
    shown.current = { kind, worn };
    view.current?.setModel(kind, worn);
  }, [kind, worn]);

  useEffect(() => {
    view.current?.refresh();
  });

  const pick = (i) => {
    setPart(i);
    view.current?.look(i);
  };

  return (
    <div
      className="ob-v-root"
      style={{
        fontFamily: "Manrope, system-ui, sans-serif",
        fontSize: "18px",
        lineHeight: "1.65",
        color: tabs ? "#ffffff" : "#0b0d2b",
        background: tabs ? "#060a33" : "transparent",
      }}
    >
      {tabs && (
        <div
          className="ob-v-tabs"
          role="group"
          aria-label="Choose a model"
          style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "24px" }}
        >
          {Object.keys(MODELS).map((id) => (
            <button
              key={id}
              className="ob-v-tab"
              type="button"
              onClick={() => {
                setKind(id);
                setPart(0);
              }}
              aria-pressed={id === kind}
              style={{
                minHeight: "52px",
                padding: "8px 24px",
                border: "1px solid #3c49b8",
                borderRadius: "999px",
                font: "700 16px/1.25 Manrope, system-ui, sans-serif",
                cursor: "pointer",
                background: id === kind ? "#d9bc45" : "transparent",
                color: id === kind ? "#0b0d2b" : "#ffffff",
              }}
            >
              {MODELS[id].name}
            </button>
          ))}
        </div>
      )}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
          gap: "0 clamp(28px, 4vw, 64px)",
          alignItems: "center",
        }}
      >
        <div style={{ gridColumn: tabs ? "auto" : "1 / -1", minWidth: "0" }}>
          <div
            className="ob-v-stage"
            ref={stage}
            style={{
              position: "relative",
              height: tabs ? "clamp(520px, 48vw, 700px)" : "580px",
              background: "radial-gradient(circle at 50% 42%, #2c46c4, #0b1558)",
              borderRadius: tabs ? "28px" : "24px 24px 0 0",
              overflow: "hidden",
            }}
          >
            <canvas
              className="ob-v-canvas"
              ref={canvas}
              tabIndex="0"
              role="img"
              aria-label={`3D example of a ${model.name.toLowerCase()}. Use the arrow keys to turn it, plus and minus to zoom.`}
              style={{ position: "absolute", inset: "0", width: "100%", height: "100%", display: "block" }}
            ></canvas>
            {model.parts.map(([name, text], i) => (
              <button
                key={name}
                data-spot="1"
                type="button"
                onClick={() => pick(i)}
                aria-pressed={i === part}
                aria-label={name}
                style={{
                  position: "absolute",
                  margin: "-22px 0 0 -22px",
                  width: "44px",
                  height: "44px",
                  padding: "0",
                  border: "0",
                  background: "transparent",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "28px",
                    height: "28px",
                    boxSizing: "border-box",
                    borderRadius: "50%",
                    border: "2px solid #ffffff",
                    boxShadow: "0 1px 6px rgba(11,13,23,.45)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    font: "700 14px/1 Manrope, system-ui, sans-serif",
                    background: i === part ? "#d9bc45" : "#0a0af0",
                    color: i === part ? "#0b0d2b" : "#ffffff",
                  }}
                >
                  {i + 1}
                </span>
              </button>
            ))}
            <p
              style={{
                position: "absolute",
                left: "0",
                top: "0",
                margin: "0",
                padding: "16px 20px 4px",
                color: "#ffffff",
                textShadow: "0 1px 6px #0b1558",
                fontSize: "15px",
                lineHeight: "1.4",
                fontWeight: "500",
                pointerEvents: "none",
              }}
            >
              Example model. Yours is made to fit you.
            </p>
            <p
              style={{
                position: "absolute",
                left: "20px",
                bottom: "26px",
                margin: "0",
                fontSize: "15px",
                lineHeight: "1.4",
                color: "#dfe5ff",
                pointerEvents: "none",
              }}
            >
              Drag to spin
            </p>
            <div
              role="group"
              aria-label="Move the model"
              style={{
                position: "absolute",
                right: "14px",
                bottom: "14px",
                display: "flex",
                background: "#ffffff",
                borderRadius: "999px",
                overflow: "hidden",
              }}
            >
              <button
                className="ob-v-tool ob-v-turn"
                type="button"
                onClick={() => view.current?.turn(-0.8)}
                aria-label="Turn left"
                style={{
                  width: "44px",
                  height: "44px",
                  border: "0",
                  background: "#ffffff",
                  color: "#0a0af0",
                  cursor: "pointer",
                  padding: "11px",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5" />
                </svg>
              </button>
              <button
                className="ob-v-tool ob-v-turn"
                type="button"
                onClick={() => view.current?.turn(0.8)}
                aria-label="Turn right"
                style={{
                  width: "44px",
                  height: "44px",
                  border: "0",
                  background: "#ffffff",
                  color: "#0a0af0",
                  cursor: "pointer",
                  padding: "11px",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5" />
                </svg>
              </button>
              <button
                className="ob-v-tool"
                type="button"
                onClick={() => view.current?.zoom(1.35)}
                aria-label="Zoom in"
                style={{
                  width: "44px",
                  height: "44px",
                  border: "0",
                  background: "#ffffff",
                  color: "#0a0af0",
                  cursor: "pointer",
                  padding: "11px",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
              <button
                className="ob-v-tool"
                type="button"
                onClick={() => view.current?.zoom(1 / 1.35)}
                aria-label="Zoom out"
                style={{
                  width: "44px",
                  height: "44px",
                  border: "0",
                  background: "#ffffff",
                  color: "#0a0af0",
                  cursor: "pointer",
                  padding: "11px",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14" />
                </svg>
              </button>
            </div>
            <div
              role="group"
              aria-label="What to show"
              style={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                top: "48px",
                display: "flex",
                padding: "4px",
                borderRadius: "999px",
                background: "#0b1558",
                whiteSpace: "nowrap",
              }}
            >
              <button
                type="button"
                onClick={() => setWorn(true)}
                aria-pressed={worn}
                style={{
                  minHeight: "44px",
                  padding: "0 18px",
                  border: "0",
                  borderRadius: "999px",
                  cursor: "pointer",
                  font: "700 15px Manrope, system-ui, sans-serif",
                  background: worn ? "#d9bc45" : "transparent",
                  color: worn ? "#0b0d2b" : "#ffffff",
                }}
              >
                On a person
              </button>
              <button
                type="button"
                onClick={() => setWorn(false)}
                aria-pressed={!worn}
                style={{
                  minHeight: "44px",
                  padding: "0 18px",
                  border: "0",
                  borderRadius: "999px",
                  cursor: "pointer",
                  font: "700 15px Manrope, system-ui, sans-serif",
                  background: worn ? "transparent" : "#d9bc45",
                  color: worn ? "#ffffff" : "#0b0d2b",
                }}
              >
                Device only
              </button>
            </div>
            {busy && (
              <div
                role="status"
                aria-label="Loading the 3D person"
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: "128px",
                  height: "128px",
                  margin: "-64px 0 0 -64px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  className="ob-v-load"
                  aria-hidden="true"
                  width="128"
                  height="128"
                  viewBox="0 0 128 128"
                  fill="none"
                  style={{ position: "absolute", inset: "0" }}
                >
                  <circle cx="64" cy="64" r="60" stroke="#4b5fd6" strokeWidth="3" />
                  <path d="M64 4a60 60 0 0 1 60 60" stroke="#d9bc45" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <img src="/img/mark-white-220.webp" alt="" style={{ height: "78px", width: "auto" }} />
              </div>
            )}
            {failed && (
              <p
                role="status"
                style={{
                  position: "absolute",
                  inset: "0",
                  margin: "0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  padding: "40px",
                  color: "#ffffff",
                }}
              >
                The 3D model could not load on this device.
              </p>
            )}
          </div>
          {space && (
            <button
              className="ob-v-space"
              type="button"
              onClick={() => openRoom(kind, space)}
              style={{
                width: "100%",
                display: "flex",
                textDecoration: "none",
                boxSizing: "border-box",
                minHeight: "56px",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                border: "0",
                borderRadius: tabs ? "999px" : "0",
                background: "#d9bc45",
                color: "#0b0d2b",
                font: "700 17px Manrope, system-ui, sans-serif",
                cursor: "pointer",
                margin: tabs ? "12px 0 0" : "0",
              }}
            >
              <img src="/img/room-icon.svg" alt="" width="24" height="24" />
              View in your space
            </button>
          )}
        </div>
        {tabs && (
          <div style={{ minWidth: "0", paddingTop: "28px" }}>
            <h3 style={{ margin: "0 0 8px", font: "600 38px/1.15 'Playfair Display', Georgia, serif" }}>{model.name}</h3>
            <p style={{ margin: "0 0 24px", fontSize: "20px" }}>{model.about}</p>
            <div style={{ borderTop: "1px solid #2a3594" }}>
              {model.parts.map(([name, text], i) => (
                <div key={name} style={{ borderBottom: "1px solid #2a3594" }}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-expanded={i === part}
                    style={{
                      display: "flex",
                      width: "100%",
                      alignItems: "center",
                      gap: "16px",
                      padding: "16px 0",
                      border: "0",
                      background: "transparent",
                      color: "inherit",
                      textAlign: "left",
                      cursor: "pointer",
                      font: "600 24px/1.25 'Playfair Display', Georgia, serif",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        flex: "none",
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        font: "600 16px/1 Manrope, system-ui, sans-serif",
                        background: i === part ? "#d9bc45" : "#0a0af0",
                        color: i === part ? "#0b0d2b" : "#ffffff",
                      }}
                    >
                      {i + 1}
                    </span>
                    <span>{name}</span>
                  </button>
                  {i === part && <p style={{ margin: "0", padding: "0 0 20px 48px" }}>{text}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {!tabs && (
        <div
          aria-live="polite"
          style={{
            background: "#ffffff",
            borderRadius: "0 0 24px 24px",
            color: "#0b0d2b",
            padding: "22px 28px 26px",
            minHeight: "104px",
          }}
        >
          <p style={{ margin: "0 0 4px", font: "600 24px/1.25 'Playfair Display', Georgia, serif" }}>
            {model.name}: {model.parts[part][0].toLowerCase()}
          </p>
          <p style={{ margin: "0" }}>{model.parts[part][1]}</p>
        </div>
      )}
    </div>
  );
};

export default ModelViewer;
