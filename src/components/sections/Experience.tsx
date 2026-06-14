import ExperienceListData from "../../data/experience-list-data"
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section id="experience" className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className=" heading-font text-5xl mb-10"> Experience </h2>

        <div className="relative">
            {ExperienceListData.map((experience, index) => (
                <motion.div key={index} className="relative pl-10 pb-12"
                    initial={{
                      opacity: 0,
                      x: -50,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.2,
                    }}
                    viewport={{
                      once: true,
                    }}
                  >
                  {index !== ExperienceListData.length - 1 && (
                    <div className="absolute left-3 top-3 h-full w-[2px] bg-violet-500" />
                  )}
                    <div className="absolute left-2 top-2 w-4 h-4 rounded-full bg-violet-500 border-4 border-slate-950" />
                      <div className="bg-slate-900/50 border border-violet-500/20 rounded-3xl p-6 hover:-translate-y-1 hover:border-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.25)] transition-all duration-300">
                        <p className="text-violet-400 text-sm mb-2"> {experience.period} </p>
                        <h3 className="text-xl font-bold">{experience.position}</h3>
                        <p className="text-slate-300 mb-4"> {experience.company} </p>
                        <p className="text-slate-400"> {experience.description} </p>
                      </div>
                </motion.div>
            ))}
        </div>
    </div>
    </section>
  );
}

export default Experience;