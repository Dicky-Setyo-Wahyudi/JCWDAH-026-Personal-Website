// import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import profileImg from "../../assets/images/profile.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 md:pt-0 overflow-hidden">
      <div className="absolute w-[500px] h-[500px] bg-violet-600/20 blur-[120px] rounded-full-top-40-right-20"/>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-violet-400 mb-4"> Hello I'm </p>
          <h1 className="heading-font text-4xl md:text-6xl lg:text-8xl font-black"> Dicky Setyo </h1>
          <div className="text-lg md:text-2xl mt-4 text-slate-300">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "Frontend Engineer",
                2000,
                "React Developer",
                2000,
              ]}
              repeat={Infinity}
            />
          </div>
          <p className="mt-6 max-w-xl text-slate-400"> Building scalable and high-performance web applications using modern technologies. </p>

          <div className="flex justify-between md:justify-start gap-6 md:gap-10 mt-12">
            <div>
              <h3 className="text-3xl font-bold"> 3+ </h3>
              <p>Years</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold"> 15+ </h3>
              <p>Projects</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold"> 100+ </h3>
              <p>Test Cases</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
          }}
        >
          <img src={profileImg} alt="profile" className="w-52 md:w-80 mx-auto rounded-full border-4 border-violet-500"/>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero