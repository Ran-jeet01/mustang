import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";

const VideoPinSection = () => {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  useGSAP(() => {
    if (!isMobile) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".vd-pin-section",
          start: "-15% top",
          end: "200% top",
          scrub: 1.5,
          pin: true,
        },
      });

      tl.to(".video-box", {
        clipPath: "circle(100% at 50% 50%)",
        ease: "power1.inOut",
      });
    }
  });

  return (
    <section className="vd-pin-section">
      <div
        style={{
          clipPath: isMobile
            ? "circle(100% at 50% 50%)"
            : "circle(6% at 50% 50%)",
        }}
        className="size-full video-box"
      >
        <video
          ref={video}
          src="/videos/mustang.mp4"
          poster="/images/moment-0.webp"
          playsInline muted loop autoPlay
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />

        <button
          type="button"
          className="abs-center md:scale-100 scale-200 cursor-pointer"
          aria-label={playing ? "Pause Mustang reel" : "Play Mustang reel"}
          onClick={() => playing ? video.current.pause() : video.current.play()}
        >
          <img src="/images/circle-text.svg" alt="" className="spin-circle" />
          <span className="play-btn">
            {playing ? (
              <span className="w-[2vw] h-[3vw] border-x-[.65vw] border-milk" />
            ) : (
              <img src="/images/play.svg" alt="" className="size-[3vw] ml-[.5vw]" />
            )}
          </span>
        </button>
      </div>
    </section>
  );
};

export default VideoPinSection;
