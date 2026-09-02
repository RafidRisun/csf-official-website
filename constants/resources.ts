export const resourceCategories = [
  "Publications",
  "Guidelines",
  "Posters",
  "Media",
  "Brochures",
] as const;

export type ResourceCategory = (typeof resourceCategories)[number];

export type ResourceItem = {
  title: string;
  description: string;
  href: string;
  thumbnail: string;
  format: "PDF" | "Image" | "Video";
  year: string;
};

export const resourcesByCategory: Record<ResourceCategory, ResourceItem[]> = {
  Publications: [
    {
      title: "Childhood Blindness Research",
      description:
        "Research material exploring childhood blindness, community identification, and access to appropriate care.",
      href: "/images/research/1.jpg",
      thumbnail: "/images/research/1.jpg",
      format: "Image",
      year: "2026",
    },
    {
      title: "Childhood Disability Study",
      description:
        "A visual resource from CSF Global's evidence-building work with children, families, and communities.",
      href: "/images/research/2.jpg",
      thumbnail: "/images/research/2.jpg",
      format: "Image",
      year: "2025",
    },
    {
      title: "Cerebral Palsy Research",
      description:
        "Program research supporting earlier identification, stronger services, and more inclusive systems.",
      href: "/images/research/3.jpg",
      thumbnail: "/images/research/3.jpg",
      format: "Image",
      year: "2025",
    },
  ],
  Guidelines: [
    {
      title: "Community Rehabilitation Guidance",
      description:
        "Practical guidance for delivering rehabilitation and therapy support close to children's homes.",
      href: "/images/what-we-do/therapy.jpg",
      thumbnail: "/images/what-we-do/therapy.jpg",
      format: "Image",
      year: "2026",
    },
    {
      title: "Inclusive Education Guidance",
      description:
        "A resource for strengthening participation and inclusion within classrooms and local communities.",
      href: "/images/school.jpg",
      thumbnail: "/images/school.jpg",
      format: "Image",
      year: "2025",
    },
  ],
  Posters: [
    {
      title: "Disability Inclusion Poster",
      description:
        "Community-facing visual material promoting dignity, participation, and disability inclusion.",
      href: "/images/news/1.png",
      thumbnail: "/images/news/1.png",
      format: "Image",
      year: "2026",
    },
    {
      title: "Community Awareness Poster",
      description:
        "Awareness material designed to encourage early support and reduce stigma around disability.",
      href: "/images/news/4.png",
      thumbnail: "/images/news/4.png",
      format: "Image",
      year: "2025",
    },
  ],
  Media: [
    {
      title: "CSF Global in the Community",
      description:
        "A visual story from CSF Global's community-based programs for children and their families.",
      href: "/images/gallery/15.JPG",
      thumbnail: "/images/gallery/15.JPG",
      format: "Image",
      year: "2026",
    },
    {
      title: "Inclusive Learning in Action",
      description:
        "A glimpse into learning, participation, and support within an inclusive community setting.",
      href: "/images/gallery/12.jpg",
      thumbnail: "/images/gallery/12.jpg",
      format: "Image",
      year: "2025",
    },
    {
      title: "Therapy and Family Support",
      description:
        "Media from CSF Global's therapy, caregiver engagement, and family support activities.",
      href: "/images/group-therapy.jpg",
      thumbnail: "/images/group-therapy.jpg",
      format: "Image",
      year: "2025",
    },
  ],
  Brochures: [
    {
      title: "About CSF Global",
      description:
        "An introduction to our mission, approach, services, and commitment to children with disabilities.",
      href: "/images/home/1.jpg",
      thumbnail: "/images/home/1.jpg",
      format: "Image",
      year: "2026",
    },
    {
      title: "Services and Support",
      description:
        "An overview of early intervention, rehabilitation, education, and assistive-device services.",
      href: "/images/services/1.jpg",
      thumbnail: "/images/services/1.jpg",
      format: "Image",
      year: "2026",
    },
  ],
};
