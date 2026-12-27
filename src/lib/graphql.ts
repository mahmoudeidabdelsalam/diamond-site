import type { AcademyPage, AcademySettings, Coach, NewsItem, Team, Program, Facility, FaqItem, SuccessStory, PublicTestimonial, PublicMatch } from "./types";

import { getRuntimeEnvironmentValue } from "./runtime-env";

const pageFragment = `
  fragment AcademyPageFields on Page {
    databaseId
    slug
    uri
    pageMetadata {
      seoTitleAr seoTitleEn seoDescriptionAr seoDescriptionEn
      ogTitleAr ogTitleEn ogDescriptionAr ogDescriptionEn
    }
    template {
      templateName
      ... on Template_AcademyHome { homepageContent { pageTitleAr pageTitleEn heroTitleAr heroTitleEn heroIntroAr heroIntroEn heroImage { node { sourceUrl altText } } primaryCtaLabelAr primaryCtaLabelEn primaryCtaUrl academyIntroAr academyIntroEn playerStoryTitleAr playerStoryTitleEn playerStoryHeadlineAr playerStoryHeadlineEn playerStoryIntroAr playerStoryIntroEn } }
      ... on Template_AcademyAbout { aboutPageContent { pageTitleAr pageTitleEn introductionAr introductionEn storyAr storyEn missionAr missionEn visionAr visionEn storyImage { node { sourceUrl altText } } } }
      ... on Template_AcademyPrograms { programsPageContent { pageTitleAr pageTitleEn introductionAr introductionEn programCards { nameAr nameEn descriptionAr descriptionEn } } }
      ... on Template_AcademyCoaches { coachesPageContent { pageTitleAr pageTitleEn introductionAr introductionEn sectionTitleAr sectionTitleEn } }
      ... on Template_AcademyGallery { galleryPageContent { pageTitleAr pageTitleEn introductionAr introductionEn items { image { node { sourceUrl altText } } captionAr captionEn } } }
      ... on Template_AcademyNews { newsPageContent { pageTitleAr pageTitleEn introductionAr introductionEn banner { node { sourceUrl altText } } } }
      ... on Template_AcademyContact { contactPageContent { pageTitleAr pageTitleEn introductionAr introductionEn mapUrl formNoticeAr formNoticeEn } }
      ... on Template_AcademyPlayerRegistration { registrationPageContent { pageTitleAr pageTitleEn introductionAr introductionEn requirementsAr requirementsEn formNoticeAr formNoticeEn } }
    }
  }
`;

export async function getWordPressGraphqlUrl(): Promise<string> {
  const url = await getRuntimeEnvironmentValue("WORDPRESS_GRAPHQL_URL");
  if (!url) {
    throw new Error("WORDPRESS_GRAPHQL_URL is not configured.");
  }
  return url;
}

export async function graphqlRequest<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const response = await fetch(await getWordPressGraphqlUrl(), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`WordPress GraphQL request failed (${response.status}).`);
  }

  const result = await response.json() as { data?: T; errors?: Array<{ message: string }> };
  if (result.errors?.length) {
    throw new Error(result.errors.map((error) => error.message).join(" "));
  }
  if (!result.data) {
    throw new Error("WordPress GraphQL returned no data.");
  }
  return result.data;
}

export async function getPage(slug: string): Promise<AcademyPage | null> {
  const data = await graphqlRequest<{ page?: AcademyPage | null }>(`query AcademyPage($slug: ID!) { page(id: $slug, idType: URI) { ...AcademyPageFields } } ${pageFragment}`, { slug });
  return data.page ?? null;
}

export async function getAcademySettings(): Promise<AcademySettings | null> {
  const data = await graphqlRequest<{ academySettings?: AcademySettings | null }>(`query AcademySettings { academySettings { academyNameAr academyNameEn logoUrl phone email addressAr addressEn facebookUrl instagramUrl youtubeUrl } }`);
  return data.academySettings ?? null;
}

export async function getCoaches(): Promise<Coach[]> {
  const data = await graphqlRequest<{ coaches?: { nodes: Coach[] } }>(`query Coaches { coaches(first: 30, where: { status: PUBLISH }) { nodes { databaseId title featuredImage { node { sourceUrl altText } }   coachInformation { nameAr nameEn positionAr positionEn biographyAr biographyEn coachingDescriptionAr coachingDescriptionEn experienceAr experienceEn specializationAr specializationEn qualifications { qualificationAr qualificationEn year } } } } }`);  return data.coaches?.nodes ?? [];
}

export async function getTeams(): Promise<Team[]> {
  const data = await graphqlRequest<{ teams?: { nodes: Team[] } }>(`query Teams { teams(first: 30, where: { status: PUBLISH }) { nodes { databaseId title captainNameAr captainNameEn teamInformation { nameAr nameEn summaryAr summaryEn trainingDaysAr trainingDaysEn } } } }`);
  return data.teams?.nodes ?? [];
}

export async function getPrograms(): Promise<Program[]> {
  const data = await graphqlRequest<{ programs?: { nodes: Program[] } }>(`query Programs { programs(first: 30, where: { status: PUBLISH, orderby: { field: MENU_ORDER, order: ASC } }) { nodes { databaseId slug uri featuredImage { node { sourceUrl altText } } programContent { nameAr nameEn summaryAr summaryEn overviewAr overviewEn ageRangeAr ageRangeEn levelAr levelEn durationAr durationEn scheduleAr scheduleEn availablePlacesAr availablePlacesEn } } } }`);
  return data.programs?.nodes ?? [];
}

export async function getFacilities(): Promise<Facility[]> {
  const data = await graphqlRequest<{ facilities?: { nodes: Facility[] } }>(`query Facilities { facilities(first: 30, where: { status: PUBLISH, orderby: { field: MENU_ORDER, order: ASC } }) { nodes { databaseId slug featuredImage { node { sourceUrl altText } } facilityContent { nameAr nameEn descriptionAr descriptionEn addressAr addressEn amenitiesAr amenitiesEn accessibilityAr accessibilityEn facilityImage { node { sourceUrl altText } } } } } }`);
  return data.facilities?.nodes ?? [];
}

export async function getFaqItems(): Promise<FaqItem[]> {
  const data = await graphqlRequest<{ faqs?: { nodes: FaqItem[] } }>(`query FaqItems { faqs(first: 30, where: { status: PUBLISH, orderby: { field: MENU_ORDER, order: ASC } }) { nodes { databaseId faqContent { questionAr questionEn answerAr answerEn displayOrder } } } }`);
  const items = data.faqs?.nodes ?? [];
  return [...items].sort((a, b) => (a.faqContent?.displayOrder ?? 0) - (b.faqContent?.displayOrder ?? 0));
}

export async function getSuccessStories(): Promise<SuccessStory[]> {
  const data = await graphqlRequest<{ successStories?: { nodes: SuccessStory[] } }>(`query SuccessStories { successStories(first: 30, where: { status: PUBLISH, orderby: { field: MENU_ORDER, order: ASC } }) { nodes { databaseId slug featuredImage { node { sourceUrl altText } } successStoryContent { titleAr titleEn summaryAr summaryEn bodyAr bodyEn } } } }`);
  return data.successStories?.nodes ?? [];
}

export async function getTestimonials(): Promise<PublicTestimonial[]> {
  const data = await graphqlRequest<{ parentTestimonials?: { nodes: PublicTestimonial[] } }>(`query ParentTestimonials { parentTestimonials(first: 30, where: { status: PUBLISH, orderby: { field: DATE, order: DESC } }) { nodes { databaseId testimonialContent { nameAr nameEn quoteAr quoteEn } } } }`);
  return data.parentTestimonials?.nodes ?? [];
}

export async function getPublicMatches(): Promise<PublicMatch[]> {
  const data = await graphqlRequest<{ publicMatches?: PublicMatch[] }>(`query PublicMatches { publicMatches { databaseId titleAr titleEn start venueAr venueEn homeScore awayScore statusAr statusEn } }`);
  return data.publicMatches ?? [];
}

export async function getNews(): Promise<NewsItem[]> {
  const data = await graphqlRequest<{ academyNewsItems?: { nodes: NewsItem[] } }>(`query AcademyNews { academyNewsItems(first: 12, where: { status: PUBLISH, orderby: { field: DATE, order: DESC } }) { nodes { databaseId date uri featuredImage { node { sourceUrl altText } } academyNewsContent { titleAr titleEn summaryAr summaryEn bodyAr bodyEn } } } }`);
  return data.academyNewsItems?.nodes ?? [];
}
