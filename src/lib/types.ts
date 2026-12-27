export type Language = "ar" | "en";

export interface AcademySettings {
  academyNameAr?: string | null;
  academyNameEn?: string | null;
  logoUrl?: string | null;
  phone?: string | null;
  email?: string | null;
  addressAr?: string | null;
  addressEn?: string | null;
  facebookUrl?: string | null;
  instagramUrl?: string | null;
  youtubeUrl?: string | null;
}

export interface PageMetadata {
  seoTitleAr?: string | null;
  seoTitleEn?: string | null;
  seoDescriptionAr?: string | null;
  seoDescriptionEn?: string | null;
  ogTitleAr?: string | null;
  ogTitleEn?: string | null;
  ogDescriptionAr?: string | null;
  ogDescriptionEn?: string | null;
}

export interface MediaImage {
  node?: { sourceUrl?: string | null; altText?: string | null } | null;
}

export interface ProgramCard { nameAr?: string | null; nameEn?: string | null; descriptionAr?: string | null; descriptionEn?: string | null }
export interface GalleryItem { image?: MediaImage | null; captionAr?: string | null; captionEn?: string | null }

export interface AcademyTemplate {
  templateName?: string | null;
  homepageContent?: { pageTitleAr?: string | null; pageTitleEn?: string | null; heroTitleAr?: string | null; heroTitleEn?: string | null; heroIntroAr?: string | null; heroIntroEn?: string | null; heroImage?: MediaImage | null; primaryCtaLabelAr?: string | null; primaryCtaLabelEn?: string | null; primaryCtaUrl?: string | null; academyIntroAr?: string | null; academyIntroEn?: string | null; playerStoryTitleAr?: string | null; playerStoryTitleEn?: string | null; playerStoryHeadlineAr?: string | null; playerStoryHeadlineEn?: string | null; playerStoryIntroAr?: string | null; playerStoryIntroEn?: string | null } | null;
  aboutPageContent?: { pageTitleAr?: string | null; pageTitleEn?: string | null; introductionAr?: string | null; introductionEn?: string | null; storyAr?: string | null; storyEn?: string | null; missionAr?: string | null; missionEn?: string | null; visionAr?: string | null; visionEn?: string | null; storyImage?: MediaImage | null } | null;
  programsPageContent?: { pageTitleAr?: string | null; pageTitleEn?: string | null; introductionAr?: string | null; introductionEn?: string | null; programCards?: ProgramCard[] | null } | null;
  coachesPageContent?: { pageTitleAr?: string | null; pageTitleEn?: string | null; introductionAr?: string | null; introductionEn?: string | null; sectionTitleAr?: string | null; sectionTitleEn?: string | null } | null;
  galleryPageContent?: { pageTitleAr?: string | null; pageTitleEn?: string | null; introductionAr?: string | null; introductionEn?: string | null; items?: GalleryItem[] | null } | null;
  newsPageContent?: { pageTitleAr?: string | null; pageTitleEn?: string | null; introductionAr?: string | null; introductionEn?: string | null; banner?: MediaImage | null } | null;
  contactPageContent?: { pageTitleAr?: string | null; pageTitleEn?: string | null; introductionAr?: string | null; introductionEn?: string | null; mapUrl?: string | null; formNoticeAr?: string | null; formNoticeEn?: string | null } | null;
  registrationPageContent?: { pageTitleAr?: string | null; pageTitleEn?: string | null; introductionAr?: string | null; introductionEn?: string | null; requirementsAr?: string | null; requirementsEn?: string | null; formNoticeAr?: string | null; formNoticeEn?: string | null } | null;
}

export interface AcademyPage {
  databaseId: number;
  slug: string;
  uri: string;
  pageMetadata?: PageMetadata | null;
  template?: AcademyTemplate | null;
}

export interface Coach {
  databaseId: number;
  title: string;
  featuredImage?: MediaImage | null;
  coachInformation?: {
    nameAr?: string | null;
    nameEn?: string | null;
    positionAr?: string | null;
    positionEn?: string | null;
    biographyAr?: string | null;
    biographyEn?: string | null;
    coachingDescriptionAr?: string | null;
    coachingDescriptionEn?: string | null;
    experienceAr?: string | null;
    experienceEn?: string | null;
    specializationAr?: string | null;
    specializationEn?: string | null;
    qualifications?: Array<{ qualificationAr?: string | null; qualificationEn?: string | null; year?: number | null }> | null;
  } | null;
}

export interface Team {
  databaseId: number;
  title: string;
  captainNameAr?: string | null;
  captainNameEn?: string | null;
  teamInformation?: {
    nameAr?: string | null;
    nameEn?: string | null;
    summaryAr?: string | null;
    summaryEn?: string | null;
    trainingDaysAr?: string | null;
    trainingDaysEn?: string | null;
  } | null;
}

export interface Program {
  databaseId: number;
  slug: string;
  uri: string;
  featuredImage?: MediaImage | null;
  programContent?: { nameAr?: string | null; nameEn?: string | null; summaryAr?: string | null; summaryEn?: string | null; overviewAr?: string | null; overviewEn?: string | null; ageRangeAr?: string | null; ageRangeEn?: string | null; levelAr?: string | null; levelEn?: string | null; durationAr?: string | null; durationEn?: string | null; scheduleAr?: string | null; scheduleEn?: string | null; availablePlacesAr?: string | null; availablePlacesEn?: string | null } | null;
}

export interface Facility {
  databaseId: number;
  slug: string;
  featuredImage?: MediaImage | null;
  facilityContent?: { nameAr?: string | null; nameEn?: string | null; descriptionAr?: string | null; descriptionEn?: string | null; addressAr?: string | null; addressEn?: string | null; amenitiesAr?: string | null; amenitiesEn?: string | null; accessibilityAr?: string | null; accessibilityEn?: string | null; facilityImage?: MediaImage | null } | null;
}

export interface FaqItem {
  databaseId: number;
  faqContent?: { questionAr?: string | null; questionEn?: string | null; answerAr?: string | null; answerEn?: string | null; displayOrder?: number | null } | null;
}

export interface SuccessStory {
  databaseId: number;
  slug: string;
  featuredImage?: MediaImage | null;
  successStoryContent?: { titleAr?: string | null; titleEn?: string | null; summaryAr?: string | null; summaryEn?: string | null; bodyAr?: string | null; bodyEn?: string | null } | null;
}

export interface PublicTestimonial {
  databaseId: number;
  testimonialContent?: { nameAr?: string | null; nameEn?: string | null; quoteAr?: string | null; quoteEn?: string | null } | null;
}

export interface PublicMatch {
  databaseId: number;
  titleAr?: string | null;
  titleEn?: string | null;
  start?: string | null;
  venueAr?: string | null;
  venueEn?: string | null;
  homeScore?: number | null;
  awayScore?: number | null;
  statusAr?: string | null;
  statusEn?: string | null;
}

export interface NewsItem {
  databaseId: number;
  date?: string | null;
  uri: string;
  featuredImage?: MediaImage | null;
  academyNewsContent?: {
    titleAr?: string | null;
    titleEn?: string | null;
    summaryAr?: string | null;
    summaryEn?: string | null;
    bodyAr?: string | null;
    bodyEn?: string | null;
  } | null;
}
