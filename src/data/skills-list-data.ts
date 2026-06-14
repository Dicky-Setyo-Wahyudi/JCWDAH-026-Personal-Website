import {FaReact, FaNodeJs, FaDocker, FaGitAlt} from "react-icons/fa";
import {SiAngular, SiTailwindcss, SiExpress, SiDjango, SiJenkins} from "react-icons/si";
import type { ISkillCategoryList } from "../models/skill-model";

const SkillListData: ISkillCategoryList = [
  {
    category: "Frontend",
    skills: [
      {
        title: "React",
        icon: FaReact,
      },

      {
        title: "Angular",
        icon: SiAngular,
      },

      {
        title: "Tailwind",
        icon: SiTailwindcss,
      },
    ],
  },
  
  {
    category: "Backend",

    skills: [
      {
        title: "NodeJS",
        icon: FaNodeJs,
      },

      {
        title: "Express",
        icon: SiExpress,
      },

      {
        title: "Django",
        icon: SiDjango,
      },
    ],
  },

  {
    category: "Tools",

    skills: [
      {
        title: "Git",
        icon: FaGitAlt,
      },

      {
        title: "Docker",
        icon: FaDocker,
      },

      {
        title: "Jenkins",
        icon: SiJenkins,
      },
    ],
  },
]

export default SkillListData;