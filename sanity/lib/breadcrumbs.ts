import type { SiteContent } from "./types";

export function breadcrumbLabels(site: SiteContent): Record<string, string> {
  const labels: Record<string, string> = {
    "/donate": site.app_donate_page.title_Donate,
    "/resources": site.components_resources_ResourcesBrowser.title_Resources,
    "/stay-connected": site.app_stay_connected_page.title_Stay_Connected,
    "/what-we-do": site.app_what_we_do_page.title_What_We_Do,
    "/what-we-do/advocacy": site.app_what_we_do_advocacy_page.title_Advocacy,
    "/what-we-do/assistive-devices":
      site.app_what_we_do_assistive_devices_page.title_Our_Assistive_Devices,
    "/what-we-do/empowerment": site.app_what_we_do_empowerment_page.title_Empowerment,
    "/what-we-do/news-stories": site.app_what_we_do_news_stories_page.title_News___Stories,
    "/what-we-do/our-research": site.app_what_we_do_our_research_page.title_Our_Research,
    "/what-we-do/our-services": site.app_what_we_do_our_services_page.title_Our_Services,
    "/who-we-are": site.app_who_we_are_page.title_Who_We_Are,
    "/who-we-are/our-history": site.app_who_we_are_our_history_page.title_Our_History,
    "/who-we-are/our-network": site.app_who_we_are_our_network_page.title_Our_Network,
    "/who-we-are/our-people": site.app_who_we_are_our_people_page.text_Our_People,
    "/who-we-are/where-we-work": site.app_who_we_are_page.title_Where_We_Work,
    "/work-with-us": site.app_work_with_us_page.title_Work_With_Us,
    "/work-with-us/internship": site.app_work_with_us_internship_page.title_Internship,
    "/work-with-us/vacancy": site.app_work_with_us_vacancy_page.title_Vacancy_Announcement,
  };

  for (const entry of site.components_Navbar.navLinks.flatMap((link) => [
    link,
    ...(link.children ?? []),
  ])) {
    const href = entry.href.replace(/\/$/, "");
    if (Object.hasOwn(labels, href) && entry.label) labels[href] = entry.label;
  }

  const details = {
    "/what-we-do/advocacy": site.advocacyPrograms.items,
    "/what-we-do/empowerment": site.empowermentPrograms.items,
    "/what-we-do/news-stories": site.news.items,
    "/what-we-do/our-research": site.research.items,
    "/what-we-do/our-services": site.services.items,
    "/who-we-are/our-network": site.networks.items,
    "/who-we-are/our-people": site.peopleData.items.map(({ id, name }) => ({
      id,
      title: name,
    })),
    "/work-with-us/vacancy": site.openingData.items,
  };

  for (const [parent, entries] of Object.entries(details)) {
    for (const { id, title } of entries) labels[`${parent}/${id}`] = title;
  }

  return labels;
}
