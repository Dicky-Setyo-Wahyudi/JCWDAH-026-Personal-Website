import type { IAboutList } from "../models/about-model";
import {Clock3,MessageSquare,Search,Zap,Users,Target} from "lucide-react";

const AboutListData: IAboutList = [
  {
    title: "Fast Learner",
    icon: Zap,
  },

  {
    title: "Team Player",
    icon: Users,
  },

  {
    title: "Problem Solver",
    icon: Target,
  },

  {
    title: "Timeliness",
    icon: Clock3,
  },

  {
    title: "Communication",
    icon: MessageSquare,
  },

  {
    title: "Detail Oriented",
    icon: Search,
  },
];

export default AboutListData;