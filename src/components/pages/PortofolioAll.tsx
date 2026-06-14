import Navbar from "../layout/Navbar";
import ProjectListData from "../../data/portofolio-list-data";
import {Card,CardContent} from "../ui/card";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

const PortofolioAll = () => {
  return (
    <>
      <Navbar />
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="heading-font text-5xl mb-10"> All Portofolio </h1>
          <p className="text-slate-400 max-w-2xl mb-12"> Selected projects showcasing frontend development, dashboard systems, and modern web applications. </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ProjectListData.map((project) => (
              <Card key={project.id} className="h-full flex flex-col bg-slate-900/80 border border-violet-500/20 rounded-3xl overflow-hidden hover:-translate-y-2 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] transition-all duration-300">
                <img src={project.image} alt={project.title} className="w-full h-64 object-cover"/>
                <CardContent className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-white"> {project.title} </h3>
                  <h3 className="text-slate-400 text-sm mt-2 line-clamp-2"> {project.shortDescription} </h3>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.technologies.slice(0,3).map((tech) => (
                      <span key={tech} className="px-3 py-1 text-xs rounded-full bg-violet-500/20 text-violet-300"> {tech} </span>
                    ))}
                  </div>
                  <Link to={`/project/${project.id}`} className="mt-auto pt-4">
                    <Button className="w-full bg-violet-600 hover:bg-violet-700 mt-auto"> View Details </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <Link to="/">
            <div className="flex justify-end mt-6">
              <Button className="bg-violet-600 hover:bg-violet-700"> Back </Button>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
};

export default PortofolioAll;