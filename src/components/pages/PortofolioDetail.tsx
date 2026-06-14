import Navbar from "../layout/Navbar";
import { useParams, Link } from "react-router-dom";
import ProjectListData from "../../data/portofolio-list-data";
import { Button } from "../ui/button";
import {FaReact, FaNodeJs} from "react-icons/fa";
import {SiTypescript, SiTailwindcss, SiExpress, SiMysql, SiRedux, SiFirebase} from "react-icons/si";
import { GrOracle } from "react-icons/gr";
import { useNavigate } from "react-router-dom";

const PortofolioDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const project = ProjectListData.find((item) => item.id === Number(id));
  const techIcons: Record<string, React.ReactNode> = {
      React: <FaReact />,
      TypeScript: <SiTypescript />,
      NodeJS: <FaNodeJs />,
      Express: <SiExpress />,
      MySQL: <SiMysql />,
      TailwindCSS: <SiTailwindcss />,
      Redux: <SiRedux />,
      Firebase: <SiFirebase />,
      Oracle: <GrOracle />
  };

  if (!project) 
    {
      return <h1>Project Not Found</h1>;
    }

  return (
    <>
        <Navbar />
          <section className="py-32">
            <div className="max-w-7xl mx-auto px-6">
              <h1 className="text-5xl font-bold mb-12"> {project.title} </h1>
              <div className="grid md:grid-cols-2 gap-12">
                <img src={project.image} alt={project.title} className=" rounded-3xl border"/>
                
                <div>
                  <p className="mb-6"> {project.shortDescription} </p>
                  <h3 className="font-bold mb-3"> Technologies </h3>
                  <div className="flex gap-2 flex-wrap mb-8">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 border border-violet-500/20"> {techIcons[tech]} {tech} </span>
                    ))}
                  </div>
                  <div className="mt-8 p-6 rounded-3xl border border-violet-500/20 bg-slate-900/50">
                      <h3 className="text-2xl font-bold mb-6"> STAR Method </h3>
                        <ul className="space-y-6">
                          <li>
                              <h4 className="font-bold text-violet-400"> Situation </h4>
                              <p className="text-slate-300 mt-2"> {project.situation} </p>
                          </li>
                          <li>
                            <h4 className="font-bold text-violet-400"> Task </h4>
                            <p className="text-slate-300 mt-2"> {project.task} </p>
                          </li>

                          <li>
                            <h4 className="font-bold text-violet-400"> Action </h4>
                            <p className="text-slate-300 mt-2"> {project.action} </p>
                          </li>

                          <li>
                            <h4 className="font-bold text-violet-400"> Result </h4>
                            <p className="text-slate-300 mt-2"> {project.result} </p>
                          </li>
                        </ul>
                   </div>

                  <Link to="/projects">
                    <div className="flex justify-end mt-6">
                      <Button onClick={() => navigate(-1)} className="bg-violet-600 hover:bg-violet-700"> Back </Button>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </section>
    </>
  );
};

export default PortofolioDetail;