import { motion, useReducedMotion } from "framer-motion";

const AuthWaves = () => {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#03051d]"
      style={{
        background:
          "radial-gradient(ellipse 52% 62% at 91% 3%, #ff087b 0%, #d40068 34%, rgba(119, 0, 88, 0.72) 58%, transparent 100%), radial-gradient(ellipse 78% 70% at 57% 42%, rgba(50, 20, 125, 0.88) 0%, rgba(18, 19, 94, 0.74) 49%, transparent 100%), linear-gradient(160deg, #09051b 0%, #090b37 52%, #07124c 100%)",
      }}
    >
      <motion.div
        className="absolute -right-[13%] -top-[34%] h-[82vh] w-[68vw] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255, 0, 112, 0.84), rgba(232, 0, 105, 0.4) 57%, transparent 100%)",
          filter: "blur(36px)",
        }}
        animate={reduce ? undefined : { opacity: [0.85, 1, 0.85], scale: [1, 1.05, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Shared SVG defs for gradients and soft blur */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <linearGradient id="auth-wave-shadow" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#02030c" />
            <stop offset="1" stopColor="#070821" />
          </linearGradient>
          <linearGradient id="auth-wave-violet" x1="0" y1="0" x2="1" y2="0.8">
            <stop stopColor="#09104a" stopOpacity="0.12" />
            <stop offset="0.55" stopColor="#24106f" stopOpacity="0.56" />
            <stop offset="1" stopColor="#a00062" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="auth-wave-blue" x1="0" y1="0" x2="1" y2="0.4">
            <stop stopColor="#07134d" />
            <stop offset="0.56" stopColor="#101278" />
            <stop offset="1" stopColor="#080d3b" />
          </linearGradient>
          <filter id="auth-wave-soft" x="-10%" y="-20%" width="120%" height="140%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
      </svg>

      {/* Each wave sits on its own GPU-composited layer so the blur is cached once */}
      <motion.svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full will-change-transform"
        initial={{ scale: 1.04 }}
        animate={
          reduce
            ? { scale: 1.04 }
            : { x: [-12, 12], y: [-6, 8], scale: [1.04, 1.055] }
        }
        transition={{
          duration: 16,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      >
        <path
          d="M0 0H330C380 0 422 19 428 54C434 85 405 101 421 126C441 158 410 190 365 220C327 245 310 280 260 279C201 278 165 306 113 280C70 259 36 241 0 254Z"
          fill="url(#auth-wave-shadow)"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full will-change-transform"
        initial={{ scale: 1.04 }}
        animate={
          reduce
            ? { scale: 1.04 }
            : { x: [14, -14], y: [-8, 10], scale: [1.04, 1.06] }
        }
        transition={{
          duration: 19,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      >
        <path
          d="M455 0H1200V238C1171 252 1153 278 1111 292C1068 308 1021 305 988 285C956 265 947 229 914 214C869 194 834 203 796 184C752 162 718 126 666 122C608 118 565 108 535 80C506 53 478 29 455 0Z"
          fill="#f00078"
          opacity="0.2"
          filter="url(#auth-wave-soft)"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full will-change-transform"
        initial={{ scale: 1.04 }}
        animate={
          reduce
            ? { scale: 1.04 }
            : { x: [-16, 16], y: [10, -10], scale: [1.04, 1.06] }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      >
        <path
          d="M0 276C58 247 103 252 153 276C204 300 251 294 304 268C355 243 395 204 459 183C520 163 563 136 615 137C672 138 714 169 757 194C806 222 858 221 903 243C952 266 971 309 1021 316C1082 324 1135 283 1200 246V468C1131 479 1074 438 1006 432C934 426 885 457 817 450C746 443 709 405 641 402C573 399 532 434 464 432C393 430 363 402 296 410C225 418 180 455 112 439C66 428 29 402 0 414Z"
          fill="url(#auth-wave-violet)"
          filter="url(#auth-wave-soft)"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full will-change-transform"
        initial={{ scale: 1.04 }}
        animate={
          reduce
            ? { scale: 1.04 }
            : { x: [12, -12], y: [-8, 8], scale: [1.04, 1.055] }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      >
        <path
          d="M0 388C63 375 109 404 169 418C234 433 282 408 344 405C406 402 434 425 489 420C550 414 579 390 640 399C700 407 740 448 809 454C874 460 917 436 978 434C1064 432 1121 478 1200 457V700H0Z"
          fill="url(#auth-wave-blue)"
          opacity="0.92"
          filter="url(#auth-wave-soft)"
        />
      </motion.svg>

      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M0 535C92 512 143 536 218 550C299 565 358 547 426 536C510 522 574 531 644 557C713 583 782 592 852 578C937 560 1016 525 1091 543C1133 553 1170 573 1200 570V700H0Z"
          fill="#030827"
          opacity="0.34"
        />
      </svg>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(0,0,0,0.28)_100%)]" />
    </div>
  );
};

export default AuthWaves;
