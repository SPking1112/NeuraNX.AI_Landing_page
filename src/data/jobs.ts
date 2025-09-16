export interface Job {
  id: string;
  title: string;
  type: string;
  description: string;
  location: string;
  salaryRange: string;
}

export const jobs: Job[] = [
  {
    id: "ui-ux-product-designer",
    title: "UI/UX Product Designer",
    type: "Full Time",
    description: "Product designers conceptualize both UI/UX design but it also provides a broader understanding of the entire product.",
    location: "London, UK",
    salaryRange: "$35,30K"
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    type: "Remote",
    description: "Includes creating and sharing content on social media networks to achieve marketing and branding goals.",
    location: "New York",
    salaryRange: "$50,60K"
  },
  {
    id: "web-developer",
    title: "Web Developer",
    type: "Remote",
    description: "Encompasses a set of skills including web design, front-end development and redevelopment & server management.",
    location: "New York",
    salaryRange: "$40,50K"
  },
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    type: "Full Time",
    description: "Graphic designers combine art and technology to be message through images and the layout of websites and printed.",
    location: "New York",
    salaryRange: "$30,40K"
  },
  {
    id: "vp-growth-marketing",
    title: "VP of Growth Marketing",
    type: "Full Time",
    description: "Marketing often work closely with other departments such as product development sales & analytics implement.",
    location: "London, UK",
    salaryRange: "$60,80K"
  },
  {
    id: "lead-product-design",
    title: "Lead of Product Design",
    type: "Remote",
    description: "Encompasses a set of skills including web design both and development tools & at redefines craft & senior management.",
    location: "United State",
    salaryRange: "$70,90K"
  }
];