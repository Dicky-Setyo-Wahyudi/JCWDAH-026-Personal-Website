import { motion } from "framer-motion";
import AboutListData from "../../data/about-list-data";

const About = () => {
  return (
    <section id="about" className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
        >
          <h2 className="heading-font text-5xl mb-10"> About Me </h2>
          <p className="text-slate-400 max-w-3xl"> Passionate Full Stack Developer specializing in React, TypeScript, NodeJS and modern web technologies. </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {AboutListData.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="glass p-6 rounded-3xl hover:scale-105 transition duration-300">
                  <Icon size={32} className="text-violet-400 mb-4"/>
                  <h3 className="font-bold"> {item.title} </h3>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;