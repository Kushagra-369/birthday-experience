import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  X,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

interface PersonMemory {
  name: string;
  subtitle: string;
  message: string;
  photos: string[];
}

interface MemoriesProps {
  name?: string;
  onContinue?: () => void;
}

const people: PersonMemory[] = [
  {
    name: "Urvish Khanchi",
    subtitle: "A collection of good times",
    message: "Some people become a part of the story without even trying. Here's to the memories, the laughter and everything in between.",
    photos: [
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798228439/249ace8a-f865-4c14-af30-70d690a0305f_il0hfm.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798228449/bc5e18a8-1bc1-42f0-bb83-48695309ca8f_ibzfn0.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798228452/98eec41f-0357-40b3-8440-3470ca5c2786_xebtoj.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798228464/b2cf1c98-e394-4d9e-888a-ec6c012060d7_hcqieu.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229165/a7f4aaaa-56c4-4aef-9f4f-528143c66d2b_k3swer.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229166/bddcf52e-44f5-4878-b924-7df28fafdec4_bv6c6o.jpg",
    ],
  },
  {
    name: "Raghav Gupta",
    subtitle: "Moments worth keeping",
    message: "Not every memory needs a special occasion. Sometimes, the people around us make an ordinary moment unforgettable.",
    photos: [
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798228787/d54e58fc-ca15-4ce5-a663-344657f27c40_avzgpi.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798228791/47606a22-b689-4c13-82b6-6a9b87dd2f2f_vzo2dm.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798228825/a23e4c90-4d63-4368-91ea-910c38375ae6_yc0tsk.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798228839/da024b6a-8798-4bc7-a3e4-963ce9149ad7_nbi6y8.jpg",
    ],
  },
  {
    name: "Prananjay Aggarwal",
    subtitle: "A little piece of the journey",
    message: "Different moments, different memories, one thing in common: they deserve a place in the album.",
    photos: [
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229200/077e9ece-7487-41e9-abb6-63beaf1b396d_cb7cmg.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229203/34462d20-4fdf-4a05-bdd4-b68c8ed19179_wjww8r.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229373/7f74f834-aef6-4b92-bb7c-edb7c6a3b6dc_z95xnm.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229375/a0f7e817-d06e-4026-a121-2c1dd8d20bdd_goo9mz.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798354199/2affcc3f-6974-4a0a-813d-408bd951a8ab_lh7nmz.jpg"
    ],
  },

  {
    name: "Shivam Bhatia",
    subtitle: "A friend worth remembering",
    message: "Four little glimpses of friendship, laughter and moments I hope we get to experience together again.",
    photos: [
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798354173/Screenshot_From_2026-12-27_12-19-05_meguu2.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798354177/Screenshot_From_2026-12-27_12-19-28_lifaln.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798354215/711632ef-bbd0-49cf-bf5a-ada6974a0393_qebj2c.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798354316/Screenshot_From_2026-12-27_12-21-41_lpf5dk.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798357701/0276e521-8457-4c06-af7e-9aef84237c3e_e0jopx.jpg"
    ],
  },

  {
    name: "Vinay Dhiman",
    subtitle: "The moments in between",
    message: "A few snapshots from a journey that keeps giving us reasons to smile.",
    photos: [
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229802/ae35f482-f323-4169-aef8-0ddb9a5d5d1a_zbmsqh.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229800/5d670c03-178a-451d-9923-251ab9afdef9_ynrrwr.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229804/6817af7d-8dee-4e9d-ab1e-45a0f6b0a073_m9ocpi.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229807/95bb0f03-1eb2-4e34-897c-faec2cdf2ff0_hsxfsr.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229817/Screenshot_From_2026-12-26_01-46-28_cxgv1t.png",
    ],
  },
  {
    name: "Cherag Gupta",
    subtitle: "Good memories, good company",
    message: "Some frames are too good to leave in a gallery. They belong in a little collection of their own.",
    photos: [
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229910/fb63dc09-12c5-4807-ab70-1266ed1aac3a_vlzjqo.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229913/f9a60d00-0ef7-41a0-b7ad-032c5631a560_vxhqy0.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229933/Screenshot_From_2026-12-26_01-48-44_ct61pr.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798229956/Screenshot_From_2026-12-26_01-49-09_pmlqoo.png",
    ],
  },
  {
    name: "Ansh",
    subtitle: "One frame, one memory",
    message: "Even a single picture can hold a whole lot of memories. This one gets its own little place here.",
    photos: [
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230653/c40d4400-863f-4617-bee2-6e2605c4cad1_c0t59n.jpg",
    ],
  },
  {
    name: "Vinay Singh",
    subtitle: "Captured along the way",
    message: "A couple of frames, a lot of memories. Some things are better saved than explained.",
    photos: [
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230034/Screenshot_From_2026-12-26_01-50-24_amgb0u.png",
    ],
  },
  {
    name: "Sawan Gund",
    subtitle: "A moment to remember",
    message: "One photograph, one little chapter in the album. Because every person deserves a place in the story.",
    photos: [
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230257/Screenshot_From_2026-12-26_01-53-11_e2e4e4.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798354230/a9281583-c7a2-49df-9448-18f8e8150be6_hoavsi.jpg"
    ],
  },
  {
    name: "Arun",
    subtitle: "The album keeps growing",
    message: "The best part of memories is that they stay with us long after the moment has passed.",
    photos: [
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230373/2e32bd01-f8b5-4297-bef0-d95d63462025_h8ox27.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230376/cd7bd732-8d6e-4028-a293-1f42a867a3f9_y9xwvk.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230379/bc04f30b-3131-4a0c-a7a4-2ef306c8358a_ufa7ks.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230382/Screenshot_From_2026-12-26_01-56-17_sm8bim.png",
    ],
  },
  {
    name: "Shruti",
    subtitle: "A page of its own",
    message: "A little collection of moments that deserve to be remembered, appreciated and revisited.",
    photos: [
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230723/Screenshot_From_2026-12-26_02-01-49_fdeobb.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230739/Screenshot_From_2026-12-26_02-02-13_ur30x5.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230762/Screenshot_From_2026-12-26_02-02-33_dgupjs.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798276886/Screenshot_From_2026-12-26_14-50-48_mucdic.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798355405/Screenshot_From_2026-12-27_12-39-55_v9yvfe.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798355462/Screenshot_From_2026-12-27_12-40-49_nwp4s5.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798355651/Screenshot_From_2026-12-27_12-44-00_qixaxu.png"
    ],
  },
  {
    name: "Dhriti",
    subtitle: "Little moments, lasting memories",
    message: "Some pictures make you pause for a second and smile. That's what this little collection is for.",
    photos: [
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230791/Screenshot_From_2026-12-26_02-02-59_oypy6n.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230830/95606efa-36a0-4f2a-af19-e0f87c4f4e50_dldpme.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230844/Screenshot_From_2026-12-26_02-03-55_iqgn9p.png",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798230909/701da81c-f553-4b52-b875-6f94bd72eaa7_oan6j3.jpg",
      "https://res.cloudinary.com/dzrvibnxs/image/upload/v1798355700/f47d1f0c-78fc-4330-bfc5-77e821df049b_jzjvf3.jpg",
    ],
  },
];

const captions = [
  "A little moment, a lovely memory.",
  "Some frames just feel special.",
  "A face worth remembering.",
  "A little piece of happiness.",
  "No occasion needed. Just a good moment.",
  "Main character energy, always.",
  "One for the memory box.",
  "A moment frozen in its own little world.",
  "Some things deserve a place on the wall.",
  "Just being you. That's the memory.",
  "A snapshot with its own little story.",
  "The kind of moment you smile at later.",
];

const positions = [
  { left: "2%", top: "8%", rotate: -7 },
  { left: "82%", top: "8%", rotate: 6 },
  { left: "9%", top: "57%", rotate: 5 },
  { left: "75%", top: "57%", rotate: -5 },
  { left: "39%", top: "2%", rotate: -3 },
  { left: "59%", top: "5%", rotate: 4 },
  { left: "23%", top: "62%", rotate: 4 },
  { left: "66%", top: "62%", rotate: -4 },
  { left: "1%", top: "34%", rotate: -3 },
  { left: "86%", top: "34%", rotate: 4 },
];

const normalize = (value: string) =>
  value.toLowerCase().trim().replace(/[^a-z0-9]/g, "");

export default function Memories({ name, onContinue }: MemoriesProps) {
  const requestedName =
    name || new URLSearchParams(window.location.search).get("name") || "";

  const person = useMemo(
    () => {
      const target = normalize(requestedName);
      return people.find(
        (item) =>
          normalize(item.name) === target ||
          normalize(item.name.split(" ")[0]) === target
      );
    },
    [requestedName]
  );

  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  useEffect(() => {
    setActivePhoto(null);
  }, [requestedName]);

  useEffect(() => {
    if (activePhoto === null) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePhoto(null);

      if (!person || person.photos.length <= 1) return;

      if (event.key === "ArrowRight") {
        setActivePhoto((current) =>
          current === null ? 0 : (current + 1) % person.photos.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActivePhoto((current) =>
          current === null
            ? 0
            : (current - 1 + person.photos.length) % person.photos.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [activePhoto, person]);

  if (!person) {
    return (
      <main className="memory-page memory-error">
        <Sparkles size={28} />
        <h1>This memory album is hiding...</h1>
        <p>We couldn't find a collection for this birthday link.</p>
      </main>
    );
  }

  const otherPhotos = person.photos.slice(1);
  const closePhoto = () => setActivePhoto(null);

  return (
    <main className="memory-page">
      <div className="memory-glow memory-glow-one" />
      <div className="memory-glow memory-glow-two" />

      <header className="memory-heading">
        <div className="memory-eyebrow">
          <Sparkles size={14} />
          A LITTLE SOMETHING JUST FOR YOU
        </div>

        <h1>
          A box full of <em>little memories.</em>
        </h1>

        <p>Little snapshots, saved in one special place.</p>
      </header>

      <section className="memory-stage">
        <span className="stage-sparkle sparkle-one">✦</span>
        <span className="stage-sparkle sparkle-two">✧</span>
        <span className="stage-sparkle sparkle-three">✧</span>

        <div className="scattered-photos">
          {otherPhotos.map((photo, index) => {
            const position = positions[index % positions.length];

            return (
              <motion.button
                key={photo}
                className="scattered-photo"
                style={{
                  left: position.left,
                  top: position.top,
                  ["--photo-rotation" as string]: `${position.rotate}deg`,
                }}
                initial={{ opacity: 0, y: 24, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: 0.15 + index * 0.08,
                  duration: 0.65,
                  type: "spring",
                }}
                whileHover={{
                  scale: 1.08,
                  rotate: 0,
                  zIndex: 20,
                  y: -5,
                }}
                onClick={() => setActivePhoto(index + 1)}
                aria-label={`Open memory ${index + 2}`}
              >
                <div className="scattered-image">
                  <img
                    src={photo}
                    alt={`${person.name} memory ${index + 2}`}
                    loading="eager"
                  />
                </div>

                <div className="scattered-caption">
                  {captions[(index + 1) % captions.length]}
                </div>

                <span className="photo-heart">♡</span>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          className="envelope-wrap"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <button
            className={`envelope ${activePhoto === 0 ? "envelope-open" : ""}`}
            onClick={() => setActivePhoto(activePhoto === 0 ? null : 0)}
            aria-label="Open the special photo inside the envelope"
          >
            <div className="envelope-back">
              <div className="envelope-inner-photo">
                <img
                  src={person.photos[0]}
                  alt={`${person.name}'s special photo`}
                />
              </div>
            </div>

            <div className="envelope-front">
              <span>WITH LOVE</span>
              <Heart size={17} />
            </div>

            <div className="envelope-flap" />

            <div className="envelope-seal">
              <Heart size={17} fill="currentColor" />
            </div>
          </button>

          <div className="envelope-hint">
            <span>ONE SPECIAL MEMORY INSIDE</span>
            <span className="hint-arrow">↑</span>
            <strong>Click to open</strong>
          </div>
        </motion.div>
      </section>

      <section className="memory-bottom">
        <div className="memory-person">
          <span className="bottom-eyebrow">THIS LITTLE COLLECTION BELONGS TO</span>
          <h2>{person.name}</h2>
          <p>{person.subtitle}</p>
          <div className="memory-count">
            {person.photos.length}{" "}
            {person.photos.length === 1 ? "memory" : "memories"}
            <Heart size={13} />
          </div>
        </div>

        <div className="memory-message">
          <div className="message-heading">
            <Sparkles size={18} />
            <h3>A little reminder...</h3>
          </div>
          <p>{person.message}</p>
          <span>MADE OF LITTLE MOMENTS, KEPT FOREVER.</span>
        </div>

        <div className="memory-ending">
          <p>
            Some moments pass.
            <br />
            <em>The memories don't.</em>
          </p>

          {onContinue && (
            <button onClick={onContinue}>
              Continue the story <ArrowRight size={16} />
            </button>
          )}
        </div>
      </section>

      <footer className="memory-footer">
        MADE OF MOMENTS <Heart size={12} /> KEPT WITH LOVE
      </footer>

      <AnimatePresence>
        {activePhoto !== null && (
          <motion.div
            className="photo-reveal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePhoto}
          >
            <button
              className="reveal-close"
              onClick={closePhoto}
              aria-label="Close photo"
            >
              <X size={22} />
            </button>

            <motion.div
              className="revealed-memory"
              initial={{ opacity: 0, scale: 0.55, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.55, y: 30 }}
              transition={{ type: "spring", stiffness: 130, damping: 17 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="revealed-photo">
                <img
                  src={person.photos[activePhoto]}
                  alt={`${person.name} memory`}
                />
              </div>

              <div className="revealed-message">
                <Sparkles size={20} />
                <span className="revealed-eyebrow">A LITTLE MEMORY FOR YOU</span>
                <h2>{person.name}</h2>
                <p>
                  {activePhoto === 0
                    ? person.message
                    : captions[(activePhoto - 1) % captions.length]}
                </p>
                <span className="revealed-signature">KEPT WITH LOVE ♡</span>
              </div>

              <button className="return-to-envelope" onClick={closePhoto}>
                <ArrowLeft size={15} />
                Put it back
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .memory-page {
          width: 100%;
          height: 100svh;
          min-height: 650px;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          padding: 22px clamp(24px, 4vw, 76px) 12px;
          color: #fff0e9;
          background:
            radial-gradient(ellipse at 50% 35%, rgba(104,57,79,.72), transparent 52%),
            radial-gradient(ellipse at 12% 85%, rgba(76,48,83,.32), transparent 38%),
            linear-gradient(145deg, #100d19, #211426 55%, #100d19);
          font-family: Georgia, "Times New Roman", serif;
        }

        .memory-glow {
          position: absolute;
          z-index: -1;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          filter: blur(110px);
          opacity: .15;
          pointer-events: none;
        }

        .memory-glow-one {
          top: 5%;
          left: -220px;
          background: #ed9cbb;
        }

        .memory-glow-two {
          right: -220px;
          bottom: 5%;
          background: #a38ad5;
        }

        .memory-heading {
          flex: 0 0 auto;
          position: relative;
          z-index: 5;
          text-align: center;
          margin: 0 auto;
          width: 100%;
        }

        .memory-eyebrow {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          color: #dfb5c8;
          font: 9px Arial, sans-serif;
          letter-spacing: 3px;
        }

        .memory-heading h1 {
          margin: 10px 0 7px;
          font-size: clamp(38px, 4vw, 62px);
          line-height: 1.05;
          font-weight: 400;
          letter-spacing: -2px;
        }

        .memory-heading h1 em {
          color: #e9b3c8;
          font-weight: 400;
        }

        .memory-heading > p {
          margin: 0;
          color: #c4b0c5;
          font: 11px Arial, sans-serif;
        }

        .memory-stage {
          position: relative;
          flex: 1 1 auto;
          min-height: 390px;
          width: 100%;
          max-width: 1700px;
          margin: 0 auto;
          isolation: isolate;
        }

        .stage-sparkle {
          position: absolute;
          color: #d6a9c0;
          opacity: .72;
          font-size: 22px;
          pointer-events: none;
        }

        .sparkle-one { left: 31%; top: 38%; }
        .sparkle-two { right: 30%; top: 24%; }
        .sparkle-three { left: 49%; bottom: 5%; }

        .scattered-photos {
          position: absolute;
          inset: 0;
          z-index: 2;
        }

        .scattered-photo {
          position: absolute;
          width: clamp(150px, 12vw, 205px);
          padding: 9px 9px 13px;
          border: 0;
          background: #fff8f0;
          color: #443341;
          box-shadow: 0 18px 38px rgba(0,0,0,.34);
          cursor: zoom-in;
          transform: rotate(var(--photo-rotation));
          transition: box-shadow .25s ease;
        }

        .scattered-photo:hover {
          box-shadow: 0 25px 48px rgba(0,0,0,.5);
        }

        .scattered-image {
          height: clamp(145px, 19vh, 205px);
          overflow: hidden;
          background: #211a27;
        }

        .scattered-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          background: #211a27;
        }

        .scattered-caption {
          padding: 8px 3px 0;
          text-align: left;
          color: #655263;
          font: italic 10px/1.3 Georgia, serif;
        }

        .photo-heart {
          position: absolute;
          right: 10px;
          bottom: 7px;
          color: #bd849e;
          font-size: 13px;
        }

        .envelope-wrap {
          position: absolute;
          z-index: 8;
          left: 50%;
          top: 49%;
          width: 220px;
          transform: translate(-50%, -50%);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .envelope {
          position: relative;
          width: 190px;
          height: 132px;
          padding: 0;
          border: 0;
          background: transparent;
          cursor: pointer;
          filter: drop-shadow(0 18px 24px rgba(0,0,0,.35));
          perspective: 800px;
        }

        .envelope-back {
          position: absolute;
          inset: 0;
          overflow: hidden;
          background: #d5a3b7;
          border-radius: 3px;
        }

        .envelope-inner-photo {
          position: absolute;
          top: 9px;
          left: 14px;
          right: 14px;
          bottom: 8px;
          padding: 5px;
          background: #fff8f0;
          transition: transform .8s cubic-bezier(.2,.7,.2,1);
        }

        .envelope-inner-photo img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .envelope-front {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: flex;
          justify-content: center;
          align-items: end;
          gap: 8px;
          padding-bottom: 13px;
          color: #fff4ef;
          background: #c58ca4;
          clip-path: polygon(0 0, 50% 61%, 100% 0, 100% 100%, 0 100%);
          font: 9px Arial, sans-serif;
          letter-spacing: 2px;
        }

        .envelope-flap {
          position: absolute;
          inset: 0;
          z-index: 4;
          background: #e8b9cb;
          clip-path: polygon(0 0, 100% 0, 50% 67%);
          transform-origin: top center;
          transition: transform .75s cubic-bezier(.2,.7,.2,1);
        }

        .envelope-seal {
          position: absolute;
          z-index: 5;
          top: 48%;
          left: 50%;
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: #fff5f2;
          background: #a86c88;
          transform: translate(-50%, -5%);
          transition: opacity .3s;
        }

        .envelope-open .envelope-flap {
          transform: rotateX(180deg);
        }

        .envelope-open .envelope-inner-photo {
          transform: translateY(-125px) scale(1.55);
        }

        .envelope-open .envelope-seal {
          opacity: 0;
        }

        .envelope-hint {
          position: absolute;
          top: 146px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          white-space: nowrap;
          color: #e0b4c6;
          font: 9px Arial, sans-serif;
          letter-spacing: 1.5px;
          pointer-events: none;
        }

        .envelope-hint strong {
          font-size: 11px;
          font-weight: 400;
          letter-spacing: 1px;
        }

        .hint-arrow {
          font-size: 16px;
          animation: hint-bounce 1.2s infinite;
        }

        @keyframes hint-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .memory-bottom {
          flex: 0 0 auto;
          width: min(100%, 1450px);
          margin: 0 auto;
          display: grid;
          grid-template-columns: .9fr 1.4fr .9fr;
          align-items: center;
          gap: clamp(20px, 3vw, 55px);
          padding: 18px 0 12px;
          border-top: 1px solid rgba(255,255,255,.17);
        }

        .memory-person { text-align: left; }

        .bottom-eyebrow {
          color: #bb96b4;
          font: 8px Arial, sans-serif;
          letter-spacing: 2px;
        }

        .memory-person h2 {
          margin: 8px 0 4px;
          color: #fff0e9;
          font-size: clamp(25px, 2vw, 34px);
          font-weight: 400;
        }

        .memory-person p {
          margin: 0;
          color: #b5a2b7;
          font: 11px Arial, sans-serif;
        }

        .memory-count {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 9px;
          color: #e3b3c6;
          font: 10px Arial, sans-serif;
        }

        .memory-message {
          text-align: center;
          padding: 2px 28px;
          border-left: 1px solid rgba(255,255,255,.12);
          border-right: 1px solid rgba(255,255,255,.12);
        }

        .message-heading {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          color: #e6b6ca;
        }

        .memory-message h3 {
          margin: 0;
          font-size: 21px;
          font-weight: 400;
        }

        .memory-message p {
          margin: 9px 0;
          color: #cbb9cb;
          font: italic 13px/1.6 Georgia, serif;
        }

        .memory-message span {
          color: #9e859e;
          font: 8px Arial, sans-serif;
          letter-spacing: 1.8px;
        }

        .memory-ending { text-align: right; }

        .memory-ending p {
          margin: 0 0 13px;
          color: #d4bfd1;
          font: italic 17px/1.5 Georgia, serif;
        }

        .memory-ending em { color: #e8b3c7; }

        .memory-ending button {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 18px;
          border: 1px solid rgba(216,178,200,.4);
          border-radius: 40px;
          color: white;
          background: linear-gradient(120deg, #b77e98, #8970a2);
          font: 10px Arial, sans-serif;
          letter-spacing: .5px;
          cursor: pointer;
        }

        .memory-footer {
          flex: 0 0 auto;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          padding-top: 2px;
          color: #927d96;
          font: 8px Arial, sans-serif;
          letter-spacing: 1.8px;
        }

        .photo-reveal-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 24px;
          background: rgba(13,9,20,.93);
          backdrop-filter: blur(15px);
        }

        .revealed-memory {
          position: relative;
          width: min(900px, 92vw);
          max-height: 88vh;
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          align-items: center;
          gap: 28px;
          padding: 25px;
          color: #513b4b;
          background: linear-gradient(145deg, #fff8f0, #f2e4e9);
          box-shadow: 0 25px 100px #0009;
        }

        .revealed-photo {
          min-height: 260px;
          max-height: 62vh;
          display: grid;
          place-items: center;
          overflow: hidden;
          background: #241a28;
        }

        .revealed-photo img {
          display: block;
          width: 100%;
          height: 100%;
          max-height: 62vh;
          object-fit: contain;
        }

        .revealed-message {
          padding: 18px 12px;
          text-align: center;
        }

        .revealed-message > svg { color: #b57e98; }

        .revealed-eyebrow {
          display: block;
          margin-top: 13px;
          color: #a47b91;
          font: 8px Arial, sans-serif;
          letter-spacing: 2px;
        }

        .revealed-message h2 {
          margin: 18px 0 12px;
          font-size: 36px;
          font-weight: 400;
        }

        .revealed-message p {
          color: #755d70;
          font: italic 16px/1.8 Georgia, serif;
        }

        .revealed-signature {
          display: block;
          margin-top: 24px;
          color: #ad7c96;
          font: 8px Arial, sans-serif;
          letter-spacing: 2px;
        }

        .return-to-envelope {
          grid-column: 1 / -1;
          justify-self: center;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 11px 18px;
          border: 1px solid #cba4b7;
          border-radius: 30px;
          color: #805a72;
          background: transparent;
          font: 11px Arial, sans-serif;
          cursor: pointer;
        }

        .reveal-close {
          position: absolute;
          top: 20px;
          right: 20px;
          z-index: 3;
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border: 1px solid #ffffff50;
          border-radius: 50%;
          color: white;
          background: #ffffff18;
          cursor: pointer;
        }

        .memory-error {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
        }

        /* Shorter desktop screens */
        @media (max-height: 780px) and (min-width: 901px) {
          .memory-page {
            padding-top: 14px;
            padding-bottom: 8px;
          }

          .memory-heading h1 {
            font-size: 46px;
            margin: 7px 0 5px;
          }

          .memory-stage { min-height: 300px; }

          .scattered-photo {
            width: clamp(135px, 11vw, 180px);
          }

          .scattered-image {
            height: clamp(120px, 16vh, 165px);
          }

          .envelope {
            width: 170px;
            height: 118px;
          }

          .envelope-hint { top: 130px; }

          .memory-bottom { padding: 12px 0 8px; }
        }

        /* Tablet */
        @media (max-width: 900px) {
          .memory-page {
            height: auto;
            min-height: 100svh;
            overflow-x: hidden;
            overflow-y: auto;
            padding: 25px 20px;
          }

          .memory-heading h1 {
            font-size: clamp(34px, 6vw, 48px);
          }

          .memory-stage {
            flex: none;
            height: 540px;
            min-height: 540px;
          }

          .scattered-photo {
            width: clamp(115px, 18vw, 160px);
          }

          .scattered-image {
            height: clamp(110px, 17vw, 150px);
          }

          .memory-bottom {
            grid-template-columns: 1fr 1.4fr;
            gap: 18px;
          }

          .memory-message {
            grid-column: 1 / -1;
            grid-row: 2;
            border: 0;
            border-top: 1px solid #ffffff18;
            padding: 17px 8px 0;
          }

          .memory-ending { text-align: right; }
          .memory-footer { padding-top: 14px; }
        }

        /* Mobile */
        @media (max-width: 560px) {
          .memory-page { padding: 24px 12px; }

          .memory-heading h1 {
            font-size: 35px;
            letter-spacing: -1px;
          }

          .memory-stage {
            height: 560px;
            min-height: 560px;
          }

          .scattered-photo {
            width: 105px;
            padding: 5px 5px 8px;
          }

          .scattered-image { height: 105px; }
          .scattered-caption { font-size: 8px; }
          .envelope-wrap { top: 48%; }

          .memory-bottom {
            grid-template-columns: 1fr;
            gap: 22px;
            text-align: center;
          }

          .memory-person { text-align: center; }

          .memory-count { justify-content: center; }

          .memory-message {
            grid-column: 1;
            grid-row: auto;
          }

          .memory-ending { text-align: center; }

          .revealed-memory {
            grid-template-columns: 1fr;
            gap: 12px;
            padding: 15px;
            width: min(440px, 94vw);
            overflow-y: auto;
          }

          .revealed-photo {
            min-height: 180px;
            max-height: 40vh;
          }

          .revealed-photo img { max-height: 40vh; }

          .revealed-message { padding: 5px; }

          .revealed-message h2 {
            font-size: 26px;
            margin: 8px 0;
          }

          .revealed-message p { font-size: 13px; }
          .revealed-signature { margin-top: 10px; }
          .return-to-envelope { grid-column: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .memory-page *,
          .memory-page *::before,
          .memory-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </main>
  );
}