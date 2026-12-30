import { useEffect, useRef } from "react";

const FooterSection = () => {
  const splash = useRef(null);

  useEffect(() => {
    const video = splash.current;
    // Observe the rendered position, including ScrollSmoother transforms.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {
          // Keep the poster visible if autoplay is blocked.
        });
      } else if (video.currentTime > 0) {
        video.pause();
        video.currentTime = 0;
      }
    });

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="footer-section">
      <img
        src="/images/footer-dip.png"
        alt=""
        className="w-full object-cover -translate-y-1"
      />

      <div className="relative isolate bg-black md:pt-[12vh] pt-[10vh]">
        <div className="overflow-hidden z-10">
          <h1 className="general-title text-center text-milk py-5">
            #CHUGRESPONSIBLY
          </h1>
        </div>

        <video
          ref={splash}
          className="footer-video absolute bottom-0 left-1/2 -translate-x-1/2 -z-10 pointer-events-none mix-blend-lighten"
          src="/videos/mustang-splash.mp4"
          poster="/images/splash.webp"
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <img
          src="/images/splash.webp"
          alt="Chocolate milk splashing from a Mustang can"
          className="footer-splash pointer-events-none"
        />

        <div className="flex-center gap-5 relative z-10 md:mt-20 mt-5">
          <div className="social-btn">
            <img src="./images/yt.svg" alt="" />
          </div>
          <div className="social-btn">
            <img src="./images/insta.svg" alt="" />
          </div>
          <div className="social-btn">
            <img src="./images/tiktok.svg" alt="" />
          </div>
        </div>

        <div className="footer-details mt-16 md:px-10 px-5 flex gap-10 lg:flex-row flex-col justify-between text-milk font-paragraph md:text-lg font-medium">
          <div className="flex items-center lg:flex-col lg:items-start gap-5">
            <div>
              <p>Mustang Flavors</p>
            </div>
            <div>
              <p>Chug Club</p>
              <p>Student Marketing</p>
              <p>Dairy Dealers</p>
            </div>
            <div>
              <p>Company</p>
              <p>Contacts</p>
              <p>Tasty Talk</p>
            </div>
          </div>

          <div className="md:max-w-lg lg:w-[28%]">
            <p>
              Get Mustang flavor news, product updates, and event announcements.
            </p>
            <div className="flex justify-between items-center border-b border-[#D9D9D9] py-5 md:mt-10">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full placeholder:font-sans placeholder:text-[#999999]"
              />
              <img src="/images/arrow.svg" alt="arrow" />
            </div>
          </div>
        </div>

        <div className="copyright-box">
          {/* The final row with copyright and legal links. */}
          <p>© {new Date().getFullYear()} Mustang. All rights reserved.</p>
          <div className="flex items-center gap-7">
            <p>Privacy Policy</p>
            <p>Terms of Service</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;
