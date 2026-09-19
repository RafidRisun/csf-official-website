import type { BodyBlock } from "@/components/BlockRenderer";

export type WorkArea = {
  id: number;
  icon: string;
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  body: BodyBlock[];
};

export const empowermentPrograms: WorkArea[] = [
  {
    id: 1,
    icon: "/svg/services/vocational.svg",
    image: "/images/what-we-do/social-inclusion.JPG",
    imageAlt:
      "Women and families participating in a CSF Global sewing and livelihood activity",
    title: "Vocational & Livelihood Skills",
    description:
      "Skills development helps adolescents and young adults with disabilities pursue independence, employment, entrepreneurship and meaningful economic participation.",
    body: [
      {
        type: "heading",
        level: 1,
        content: "Skills for Independence and Economic Participation",
      },
      {
        type: "paragraph",
        content:
          "CSF Global supports adolescents and young adults with disabilities to develop vocational, practical and livelihood skills that promote greater independence and economic participation. Young people are encouraged to identify their strengths, build competencies and explore opportunities for employment, entrepreneurship and income generation.",
      },
      {
        type: "paragraph",
        content:
          "CSF's livelihood experience also includes support for families of children with disabilities. In 2019, the SUPPORT CP project provided livelihood assistance to ultra-poor families alongside community-based early intervention and rehabilitation.",
      },
      {
        type: "paragraph",
        content:
          "Vocational training has since been integrated into CSF's Ability Club initiative. To date, more than 220 persons with disabilities have received vocational training through CSF.",
      },
      {
        type: "heading",
        level: 2,
        content: "Our Focus",
      },
      {
        type: "list",
        format: "bullet",
        items: [
          "Vocational and technical skills development",
          "Livelihood and income-generating opportunities",
          "Entrepreneurship and self-employment",
          "Practical and independent-living skills",
          "Career exploration and transition planning",
          "Connecting skills with meaningful economic participation",
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "220+ people trained",
        content:
          "More than 220 persons with disabilities have received vocational training through CSF Global.",
      },
    ],
  },
  {
    id: 2,
    icon: "/svg/services/study.svg",
    image: "/images/gallery/7.jpg",
    imageAlt: "Young people gathering together at a CSF Global programme",
    title: "Ability Club Youth Modules",
    description:
      "A youth-focused platform where adolescents and young adults with disabilities build confidence, leadership, life skills and pathways toward future livelihoods.",
    body: [
      {
        type: "heading",
        level: 1,
        content: "A Platform Built Around Ability",
      },
      {
        type: "paragraph",
        content:
          "Ability Club helps adolescents and young adults with disabilities discover and develop their abilities. Rather than defining young people by disability, the initiative emphasizes ability, potential, confidence, participation and opportunity.",
      },
      {
        type: "paragraph",
        content:
          "Through structured youth modules, members develop skills for personal growth, social participation and future livelihoods. The club creates space for young people to explore their abilities, express themselves, make decisions and actively participate in their communities.",
      },
      {
        type: "heading",
        level: 2,
        content: "Youth Module Areas",
      },
      {
        type: "list",
        format: "bullet",
        items: [
          "Self-confidence and self-awareness",
          "Communication and interpersonal skills",
          "Leadership and teamwork",
          "Life and independent-living skills",
          "Career and vocational exploration",
          "Entrepreneurship and financial awareness",
          "Disability rights and self-advocacy",
          "Peer support and social inclusion",
          "Recreation, creativity and community participation",
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "80+ active members",
        content:
          "More than 80 members are currently engaged in and actively contributing to Ability Club.",
      },
    ],
  },
  {
    id: 3,
    icon: "/svg/services/community.svg",
    image: "/images/group-therapy.jpg",
    imageAlt:
      "Caregivers and children participating in a group capacity-building session",
    title: "Capacity Building",
    description:
      "Training and practical guidance equip professionals, families and caregivers to support children's development, rehabilitation, wellbeing and inclusion.",
    body: [
      {
        type: "heading",
        level: 1,
        content: "Knowledge Shared Across the Support Network",
      },
      {
        type: "paragraph",
        content:
          "Professionals, families and caregivers play a central role in the development, rehabilitation and wellbeing of children with disabilities. CSF Global strengthens their knowledge, skills and confidence so they can better support children at home and access appropriate services.",
      },
      {
        type: "paragraph",
        content:
          "CSF's experience includes parent training, caregiver guidance, parent self-help groups, training materials and support to access social protection and other entitlements. Caregiver-focused services also include nutritional guidance and practical support.",
      },
      {
        type: "paragraph",
        content:
          "The goal is to ensure caregivers are not only recipients of services, but knowledgeable and confident partners in their child's development and inclusion.",
      },
      {
        type: "heading",
        level: 2,
        content: "Caregiver Capacity Building Includes",
      },
      {
        type: "list",
        format: "bullet",
        items: [
          "Understanding childhood disability and developmental needs",
          "Home-based care and rehabilitation support",
          "Nutrition and child wellbeing",
          "Early identification and appropriate referral",
          "Communication and positive caregiving",
          "Assistive-device use and care",
          "Understanding disability rights and available services",
          "Accessing social protection and community resources",
          "Peer support and caregiver self-help",
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "Capacity built at every level",
        content:
          "CSF has trained 136+ Community Rehabilitation Therapists, 31,560+ Key Informants and 457+ Community Referral Network members, while 430+ caregivers have received nutritional guidance.",
      },
    ],
  },
];

export const empowermentStats = [
  { value: "220+", label: "Persons received vocational training" },
  { value: "80+", label: "Ability Club members" },
  { value: "136+", label: "Community Rehabilitation Therapists trained" },
  { value: "31,560+", label: "Key Informants trained" },
  { value: "457+", label: "Community Referral Network members trained" },
  { value: "430+", label: "Caregivers received nutritional guidance" },
];

export const advocacyPrograms: WorkArea[] = [
  {
    id: 1,
    icon: "/svg/services/community.svg",
    image: "/images/services/5.jpg",
    imageAlt: "A CSF Global community awareness and training session",
    title: "Awareness Campaigns",
    description:
      "Community-friendly communication improves understanding of disability, supports early identification and referral, and challenges stigma and exclusion.",
    body: [
      {
        type: "heading",
        level: 1,
        content: "Awareness That Reaches the Community",
      },
      {
        type: "paragraph",
        content:
          "CSF Global conducts awareness and communication activities to improve community understanding of disability, promote early identification and referral, reduce misconceptions and encourage inclusive participation.",
      },
      {
        type: "paragraph",
        content:
          "CSF has a long history of community awareness campaigns using posters, television, radio, magazines, documentaries, community volunteers, awareness programmes and public information materials. Previous programmes have raised awareness about visual impairment, trained community volunteers and distributed posters and handbills at scale.",
      },
      {
        type: "heading",
        level: 2,
        content: "Messages We Can Take Forward",
      },
      {
        type: "list",
        format: "bullet",
        items: [
          "Early identification of developmental difficulties",
          "Cerebral palsy and childhood disabilities",
          "Early intervention and rehabilitation",
          "Disability rights and social inclusion",
          "Inclusive education",
          "Assistive technology and accessibility",
          "Prevention of avoidable disability",
          "Reducing stigma and discrimination",
          "Caregiver awareness",
          "Access to health, rehabilitation and social services",
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "Accessible communication",
        content:
          "Messages are designed to reach families, young people, caregivers, community leaders, service providers and the wider public.",
      },
    ],
  },
  {
    id: 2,
    icon: "/svg/services/study.svg",
    image: "/images/resources/guidelines/Early detection.jpg",
    imageAlt: "CSF Global early detection and early intervention poster",
    title: "Posters & Advocacy Materials",
    description:
      "Clear visual materials turn complex health, disability and rights information into accessible messages for communities, schools and service providers.",
    body: [
      {
        type: "heading",
        level: 1,
        content: "Making Important Messages Easy to Understand",
      },
      {
        type: "paragraph",
        content:
          "Posters and other visual communication materials are an important part of CSF's community advocacy and awareness work. They allow complex health and disability messages to be communicated in a simple, accessible and memorable format.",
      },
      {
        type: "paragraph",
        content:
          "CSF has previously produced and distributed posters and handbills as part of large-scale awareness programmes. Childhood cataract and cerebral palsy communication used posters, television, radio, magazines and documentaries, while later eye-care programmes produced tens of thousands of posters and handbills for community awareness.",
      },
      {
        type: "heading",
        level: 2,
        content: "Current Advocacy Themes",
      },
      {
        type: "list",
        format: "bullet",
        items: [
          "Early detection",
          "Early intervention",
          "Disability rights",
          "Inclusion and inclusive education",
          "Rehabilitation",
          "Caregiver support",
          "Anti-stigma communication",
        ],
      },
      {
        type: "paragraph",
        content:
          "Materials can be displayed and distributed through communities, schools, health facilities, rehabilitation centres, community events, CSF programme locations and social media including Facebook and YouTube.",
      },
    ],
  },
];

export const advocacyThemes = [
  "Early identification",
  "Childhood disability",
  "Early intervention",
  "Disability rights",
  "Social inclusion",
  "Inclusive education",
  "Assistive technology",
  "Accessibility",
  "Caregiver awareness",
  "Anti-stigma action",
];

export const advocacyMediaLinks = [
  {
    label: "CSF Global YouTube Channel 1",
    href: "https://youtube.com/@csfglobal9926?si=gUIaMSqP53bzSFeS",
  },
  {
    label: "CSF Global YouTube Channel 2",
    href: "https://youtube.com/@csfglobal9073?si=lb0oAjAhRG5uEab1",
  },
];
