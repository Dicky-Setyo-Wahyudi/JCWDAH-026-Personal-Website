import type { ITestimonialList } from "../models/testimonial-model";

const TestimonialListData: ITestimonialList = [
  {
    id : 1,
    name : "John Doe",
    position: "Project Manager",
    company: "ABC Technology",
    comment: "Dicky consistently delivers high-quality work and communicates effectively throughout the project lifecycle.",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    position: "Frontend Lead",
    company: "XYZ Digital",
    comment:
      "Excellent attention to detail and strong problem-solving skills. A pleasure to work with.",
    avatar: "https://i.pravatar.cc/150?img=2",
  },

  {
    id: 3,
    name: "Michael Brown",
    position: "Product Owner",
    company: "Fintech Corp",
    comment:
      "Delivered all requirements on time and maintained excellent quality standards.",
    avatar: "https://i.pravatar.cc/150?img=3",
  }
]

export default TestimonialListData;