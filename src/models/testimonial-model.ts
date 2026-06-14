export default interface ITestimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  comment: string;
  avatar: string;
}

export type ITestimonialList = ITestimonial[];