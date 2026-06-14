import {Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import {Carousel,CarouselContent,CarouselItem,CarouselNext,CarouselPrevious} from "../../components/ui/carousel";
import {Link} from "react-router-dom";
import PortofolioListData from "../../data/portofolio-list-data"

const Portfolio = () => {
  return (
    <section id="portfolio" className="relative py-32 overflow-hidden">
      <div className="absolute w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full top-0 right-0" />
        <div className="max-w-7xl mx-auto px-6">
            <h2 className="heading-font text-5xl mb-10"> Portfolio </h2>
            <Carousel>
              <CarouselContent>
                {PortofolioListData.slice(0,4).map((project) => (
                  <CarouselItem key={project.id} className="md:basis-1/2 lg:basis-1/3"> 
                    <Card className="bg-slate-900/80 border border-violet-500/20 rounded-3xl overflow-hidden hover:-translate-y-2 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] transition-all duration-300">
                          <img src={project.image} alt={project.title} className="w-full h-64 object-cover"/>
                          <CardContent className="p-6">
                            <h3 className="text-xl font-bold mb-4 text-white"> {project.title} </h3>
                            <Link to={`/project/${project.id}`}>
                              <Button className="w-full bg-violet-600 hover:bg-violet-700"> Detail Portfolio </Button>
                            </Link>
                          </CardContent>
                        </Card>
                  </CarouselItem>
                  ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
            <div className="text-center mt-10">
              <Link to="/projects">
                <Button size="lg" className="mt-12 bg-violet-600 hover:bg-violet-700"> View More </Button>
              </Link>
            </div>
        </div>
    </section>
  );
}

export default Portfolio;