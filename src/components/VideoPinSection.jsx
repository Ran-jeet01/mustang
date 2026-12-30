import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const VideoPinSection = () => {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 769px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".vd-pin-section",
          start: "-15% top",
          end: "200% top",
          scrub: 1.5,
          pin: true,
        },
      });

      tl.fromTo(".video-box", { clipPath: "circle(6% at 50% 50%)" }, {
        clipPath: "circle(100% at 50% 50%)",
        ease: "power1.inOut",
      }).to(".reel-control", { top: "80%", ease: "power1.inOut" }, "<");
    });
    return () => media.revert();
  });

  return (
    <section className="vd-pin-section">
      <div className="size-full video-box">
        <video
          ref={video}
          src="/videos/mustang-flavors.mp4"
          poster="/images/mustang-flavors.webp"
          aria-label="Six Mustang flavors rotating in a chocolate milk splash"
          playsInline
          muted
          loop
          autoPlay
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />

        <button
          type="button"
          className="reel-control abs-center md:scale-100 scale-200 cursor-pointer"
          aria-label={playing ? "Pause Mustang flavor reel" : "Play Mustang flavor reel"}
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
