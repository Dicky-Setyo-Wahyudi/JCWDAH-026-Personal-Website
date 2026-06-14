export default interface IPortofolio {
  id: number;
  title: string;
  image: string;
  shortDescription: string;
  technologies: string[];
  situation: string;
  task: string;
  action: string;
  result: string;
}

export type IPortofolioList = IPortofolio[];