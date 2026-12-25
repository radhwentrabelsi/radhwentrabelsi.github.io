import { Picture } from '../../core/viewer';
import { Text } from '../text';

/** Une capture d'écran du dossier public/shots. */
export const shot = (name: string, width: number, height: number, caption: Text): Picture => ({
  src: `shots/${name}.webp`,
  width,
  height,
  caption,
});
