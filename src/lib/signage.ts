/*
 * Photos and scenes for the shop window display at /vitrina/. src/data/vitrina.json is the playlist: only the photos
 * listed in "slides" play, in list order. Each photo fills a 1920x860 frame above the band with the logo, the tagline
 * and the links. An entry names a photo in src/assets/images/erga without its extension, and the room it shows:
 *
 *   { "file": "erga-12", "room": "Κουζίνα", "caption": "Γλυφάδα", "durationMs": 10000 }
 *
 * - Add: a new line plays the photo. It looks sharp when it is 1920px wide or more.
 * - Room: "room" is the small label over the tagline, such as Κουζίνα, Ντουλάπα or Μπάνιο.
 * - Caption: "caption" adds text next to the room, such as the area.
 * - Reorder: move the line, slides play top to bottom.
 * - Hide: delete the line, the photo stays on /erga/.
 * - Retime: "durationMs" sets how long the photo stays on screen, "defaultDurationMs" applies to the rest.
 *   Anything under 3000 is raised to 3000 so the 1.2s crossfade always finishes.
 *
 * After every "interstitialEvery" photos one full screen scene plays for "sceneDurationMs", then the photos resume.
 * "scenes" is the order the scenes rotate in: press, online, process. Remove a name to drop that scene, an empty list
 * plays only photos. The scenes themselves live in src/pages/vitrina/index.astro.
 * A file name that does not exist or an unknown scene name stops the build.
 *
 * The version covers the playlist and these settings. The display reloads within 5 minutes when it changes, any other
 * edit to the page or its copy shows up with the daily reload.
 */
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import vitrinaSettings from '~/data/vitrina.json';

export type SceneName = 'press' | 'online' | 'process';

export interface SignageSlide {
  src: string;
  alt: string;
  room: string;
  caption: string | null;
  durationMs: number;
}

interface SignageContent {
  interstitialEvery: number;
  sceneDurationMs: number;
  scenes: SceneName[];
  slides: SignageSlide[];
}

export interface SignageManifest extends SignageContent {
  version: string;
}

interface PlaylistEntry {
  file: string;
  room: string;
  caption?: string;
  durationMs?: number;
}

interface VitrinaSettings {
  defaultDurationMs: number;
  interstitialEvery: number;
  sceneDurationMs: number;
  scenes: string[];
  slides: PlaylistEntry[];
}

interface ImageModule {
  default: ImageMetadata;
}

const ERGA_FOLDER = '/src/assets/images/erga/';
const ERGA_EXTENSION = '.avif';
const BASE_ALT = 'ολοκληρωμένο έργο The Kitchen Studio';
const PHOTO_WIDTH = 1920;
const SCENE_NAMES: SceneName[] = ['press', 'online', 'process'];
const MIN_DURATION_MS = 3000;
const MIN_INTERSTITIAL_EVERY = 1;
const FNV_OFFSET_BASIS = 2166136261;
const FNV_PRIME = 16777619;

const settings: VitrinaSettings = vitrinaSettings;

export const getSignageManifest = async (): Promise<SignageManifest> => {
  const modules = import.meta.glob<ImageModule>('/src/assets/images/erga/*.avif', { eager: true });
  const slides = await Promise.all(
    settings.slides.map((entry) => toSignageSlide(entry, findImage(modules, entry.file))),
  );
  const content: SignageContent = {
    interstitialEvery: Math.max(MIN_INTERSTITIAL_EVERY, settings.interstitialEvery),
    sceneDurationMs: Math.max(MIN_DURATION_MS, settings.sceneDurationMs),
    scenes: settings.scenes.map((name) => findSceneName(name)),
    slides,
  };

  return { version: hashContent(content), ...content };
};

const findSceneName = (name: string): SceneName => {
  const sceneName = SCENE_NAMES.find((knownName) => name === knownName);

  if (undefined !== sceneName) {
    return sceneName;
  } else {
    throw new Error(`src/data/vitrina.json lists the scene "${name}", the known scenes are ${SCENE_NAMES.join(', ')}`);
  }
};

const findImage = (modules: Record<string, ImageModule | undefined>, file: string): ImageMetadata => {
  const module = modules[`${ERGA_FOLDER}${file}${ERGA_EXTENSION}`];

  if (undefined !== module) {
    return module.default;
  } else {
    throw new Error(`src/data/vitrina.json lists "${file}", but ${ERGA_FOLDER} has no ${file}${ERGA_EXTENSION}`);
  }
};

const toSignageSlide = async (entry: PlaylistEntry, image: ImageMetadata): Promise<SignageSlide> => {
  const optimized = await getImage({ src: image, width: PHOTO_WIDTH, format: 'webp', quality: 80 });
  const caption = entry.caption ?? null;

  return {
    src: optimized.src,
    alt: altFor(entry.room, caption),
    room: entry.room,
    caption,
    durationMs: Math.max(MIN_DURATION_MS, entry.durationMs ?? settings.defaultDurationMs),
  };
};

const altFor = (room: string, caption: string | null): string => {
  if (null === caption) {
    return `${room}, ${BASE_ALT}`;
  }

  return `${room}, ${BASE_ALT}, ${caption}`;
};

const hashContent = ({ interstitialEvery, sceneDurationMs, scenes, slides }: SignageContent): string =>
  hashFnv1a(
    [
      `${interstitialEvery.toString()}|${sceneDurationMs.toString()}|${scenes.join(',')}`,
      ...slides.map(
        ({ src, room, caption, durationMs }) => `${src}|${room}|${caption}|${durationMs.toString()}`,
      ),
    ].join('\n'),
  );

const hashFnv1a = (text: string): string =>
  (
    text
      .split('')
      .reduce((hash, character) => Math.imul(hash ^ character.charCodeAt(0), FNV_PRIME), FNV_OFFSET_BASIS) >>> 0
  ).toString(16);
