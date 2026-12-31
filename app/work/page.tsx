import { WorkBrowser } from '@/components/browse';
import { projects } from '@/content/work';
import { ProjectGrid, Intro } from '@/components/ui';
import { meta } from '@/content/site';
export const metadata = meta(
  'Work',
  'Four projects in education, mental health and developer communities. See the brief, the creative decisions and the results.',
  '/work',
);
export default function Work() {
  return (
    <div className="wrap page portfolio">
      <Intro
        label="Case studies · 2024"
        title="Selected work"
        text="Four briefs, four ways into a story. Explore the opening shot, the edit and the audience each project reached."
      />
      <WorkBrowser count={projects.length}>
        <ProjectGrid all />
      </WorkBrowser>
    </div>
  );
}
