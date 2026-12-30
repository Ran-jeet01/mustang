import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText, ScrollSmoother } from "gsap/all";

const HeroSection = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create(".hero-title", {
      type: "chars",
    });

    const tl = gsap.timeline({
      delay: 1,
    });

    tl.to(".hero-content", {
      opacity: 1,
      y: 0,
      ease: "power1.inOut",
    })
      .to(
        ".hero-text-scroll",
        {
          duration: 1,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "circ.out",
        },
        "-=0.5"
      )
      .from(
        titleSplit.chars,
        {
          yPercent: 200,
          stagger: 0.02,
          ease: "power2.out",
        },
        "-=0.5"
      );

    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-container",
        start: "1% top",
        end: "bottom top",
        scrub: true,
      },
    });
    heroTl.to(".hero-container", {
      rotate: 7,
      scale: 0.9,
      yPercent: 30,
      ease: "power1.inOut",
    });
  });

  return (
    <section className="bg-main-bg">
      <div className="hero-container">
        <div className="hero-cans" aria-hidden="true">
          {["red", "brown", "black", "white", "brown", "blue", "red", "white", "orange", "black"].map((color, index) => (
            <img key={index} src={`/images/${color}-drink.webp`} alt="" />
          ))}
        </div>
        <div className="hero-content opacity-0">
          <div className="overflow-hidden">
            <h1 className="hero-title">Freaking Delicious</h1>
          </div>
          <div
            style={{ clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)" }}
            className="hero-text-scroll"
          >
            <div className="hero-subtitle">
              <h1>Protein + Caffeine</h1>
            </div>
          </div>

          <h2>
            Meet Mustang. The chocolate milk you grew up with, now with 20g of protein and a kick of caffeine. Pick your favorite from six flavors.
          </h2>

          <button
            type="button"
            className="hero-button cursor-pointer"
            onClick={() => ScrollSmoother.get().scrollTo(".flavor-section", true, "top top")}
          >
            Explore Mustang
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
