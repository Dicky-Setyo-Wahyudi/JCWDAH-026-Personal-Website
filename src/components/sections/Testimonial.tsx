import { motion } from "framer-motion";
import TestimonialListData from "../../data/testimonial-list-data";

const Testimonials = () => {
  return (
    <section id="testimonial" className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="heading-font text-5xl mb-10"> Testimonials </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {TestimonialListData.map((item, index) => (
            <motion.div key={item.id}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{
                once: true,
              }}
              className="bg-slate-900/50 border border-violet-500/20 rounded-3xl p-6 hover:border-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.25)] transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <img src={item.avatar} alt={item.name} className="w-14 h-14 rounded-full object-cover border-2 border-violet-500"/>

                <div>
                  <h3 className="font-bold"> {item.name} </h3>
                  <p className="text-sm text-slate-400"> {item.position} </p>
                  <p className="text-sm text-violet-400">
                    {item.company}
                  </p>
                </div>
              </div>

              <p className="text-slate-300 italic"> "{item.comment}" </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;