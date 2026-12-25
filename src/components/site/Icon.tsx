import { ICONS, type IconName } from './icons.generated';

export function Icon({ name }: { name: IconName }) {
  const { viewBox, body } = ICONS[name];
  return <svg viewBox={viewBox || undefined} aria-hidden="true" style={{ width: '100%', height: '100%' }} dangerouslySetInnerHTML={{ __html: body }} />;
}
