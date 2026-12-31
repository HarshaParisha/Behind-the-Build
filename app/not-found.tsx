import { Action, Intro } from '@/components/ui';
export default function Missing() {
  return (
    <div className="wrap page">
      <Intro label="404" title="We couldn’t find that page." />
      <div className="text-center">
        <Action to="/">Back to home</Action>
      </div>
    </div>
  );
}
