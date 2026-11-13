export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  ownerName: string;
  description: string;
  taglineHtml: string;
  resumePath: string;
  socials: SocialLink[];
}

export const site: SiteConfig = {
  ownerName: "Vadym's Portfolio",
  description: "Vadym's Portfolio - Game Developer",
  taglineHtml: `Hi, my name is <span class="text-cyan-400 font-semibold">Vadym</span>
    I love games and tech and have no free time) Cheers!`,
  resumePath: '/resume.pdf',
  socials: [
    {
      label: 'Kaggle',
      href: 'https://www.kaggle.com/vadimplataniy',
    },
  ],
};
