import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const Hero = () => {
  return (
    <motion.section
      id="home"
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div className="hero-badge">
            <span> 👋 Hello, I&#39;m </span>
          </motion.div>
          <motion.h1
  className="glitch"
  variants={fadeInUp}
  whileHover={{ scale: 0.8 }}
>
  Adaobi Anizoba
</motion.h1>

          <motion.h1 className="hero-subtitle" variants={fadeInUp}>
            Creative Software Developer
          </motion.h1>
          <motion.p className="hero-description" variants={fadeInUp}>
            {/* <motion.strong>About Me</motion.strong> */}
             with a frontend focus, building with React, Next.js, and NestJS while also working on scalable backends in Node.js, Express, and MongoDB. My toolkit includes TypeScript, Tailwind CSS, Redux, Docker, Git, Jest, and Kubernetes, which I use to create clean, reliable, and maintainable applications. I love crafting responsive interfaces backed by solid APIs. Outside of coding, I’m exploring 3D animation in Blender, learning (sometimes clumsily) how to bring ideas to life.
          </motion.p>

          <motion.div className="cta-buttons" variants={staggerContainer}>
            <motion.a
              href="#projects"
              className="cta-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.a>
            <motion.a
              href="#contacts"
              className="cta-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.a>
          </motion.div>
          <motion.div className="social-links" variants={staggerContainer}>
            <motion.a href="https://github.com" target="_blank">
              <i className="fab fa-github"></i>
            </motion.a>
            <motion.a href="https://linkedin.com" target="_blank">
              <i className="fab fa-linkedin"></i>
            </motion.a>
            <motion.a href="https://twitter.com" target="_blank">
              <i className="fab fa-twitter"></i>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-container"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Static Code Block without SyntaxHighlighter */}
          <div className="code-display">
<pre
  style={{
    margin: 0,
    padding: "2rem",
    borderRadius: "20px",
    background: "rgba(30, 41, 59, 0.8)",
    backdropFilter: "blur(10px)",
    marginBottom: 50,
    color: "#d4d4d4",
    fontSize: "0.9rem",
    whiteSpace: "pre-wrap",   // ✅ allow wrapping
    wordBreak: "break-word",  // ✅ break long lines
    overflow: "visible",      // ✅ no scrollbars
    height: "auto",           // ✅ auto-resize for content
  }}
>
              <code>
                

              </code>
            </pre>
          </div>

       
        </motion.div>
      </div>
    </motion.section>
  );
};
