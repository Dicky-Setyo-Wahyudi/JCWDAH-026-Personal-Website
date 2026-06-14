import {GitPullRequest, Mail, Cable, MapPin} from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="heading-font text-5xl mb-4"> Contact Me </h2>
        <p className="text-slate-400 mb-12">
          Feel free to reach out for collaboration,
          freelance projects, or job opportunities.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="bg-slate-900/50 border border-violet-500/20 rounded-3xl p-8">
                  <h3 className="text-2xl font-bold mb-8"> Let's Work Together </h3>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <Mail className="text-violet-400" />
                      <a href="mailto:dickysetyo99@gmail.com" className="hover:text-violet-400 transition"> Email | Dicky Setyo W </a>
                    </div>
                    <div className="flex items-center gap-4">
                      <GitPullRequest className="text-violet-400" />
                      <a href="http://github.com/Dicky-Setyo-Wahyudi" rel="noopener noreferrer" className="hover:text-violet-400 transition" target="_blank"> Github | Dicky Setyo W</a>
                    </div>

                    <div className="flex items-center gap-4">
                      <Cable className="text-violet-400" />
                      <a href="https://www.linkedin.com/in/dicky-setyo-14820214b/" rel="noopener noreferrer" className="hover:text-violet-400 transition" target="_blank"> Linkedin | Dicky Setyo W</a>
                    </div>

                    <div className="flex items-center gap-4">
                      <MapPin className="text-violet-400" />
                      <span>Indonesia</span>
                    </div>
                  </div>
                </div>
          </div>

          <div>
            <div className="bg-slate-900/50 border border-violet-500/20 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-8"> Send Message </h3>
                <form className="space-y-5">
                  <input type="text" placeholder="Your Name" className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700"/>
                  <input type="email" placeholder="Your Email" className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700"/>
                  <textarea rows={5} placeholder="Your Message" className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700"/>
                  <button type="submit" className="w-full bg-violet-600 hover:bg-violet-700 py-4 rounded-xl transition"> Send Message </button>
                </form>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;