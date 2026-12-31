export const email = 'admin@behindthebuild.in';
export const url = 'https://www.behindthebuild.in';
export const socials = [
  ['Instagram', 'https://www.instagram.com/behindthebuild_official/'],
  [
    'LinkedIn',
    'https://www.linkedin.com/company/behind-the-build-official/posts/?viewAsMember=true',
  ],
  ['YouTube', 'https://www.youtube.com/channel/UCSYVvK1307E2DyVbKGMGLQg/'],
];
export const nav = [
  ['Work', '/work'],
  ['Services', '/services'],
  ['About', '/about'],
  ['Careers', '/careers'],
  ['Contact', '/contact'],
];
export const meta = (title: string, description: string, path: string) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title: title.includes('Behind the Build') ? title : title + ' | Behind the Build',
    description,
    url: path,
    images: ['/share.jpg'],
  },
});
