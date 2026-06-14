import type { IconType } from "react-icons";

export default interface ISkill {
  title: string;
  icon: IconType;
}

export interface ISkillCategory {
  category: string;
  skills: ISkill[];
}


export type ISkillCategoryList = ISkillCategory[];