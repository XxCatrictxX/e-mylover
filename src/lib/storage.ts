import { IMAGE_WIDTHS, SIGNED_URL_TTL_SECONDS } from '../config/constants';
import { getImageDimensions, resizeToWebp } from './imageProcessing';
import { supabase } from './supabase';

const publicBucket = 'public-media';
const privateBucket = 'private-content';

function throwStorageError(message: string): never {
  throw new Error(message);
}

export function publicUrl(path: string) {
  return supabase.storage.from(publicBucket).getPublicUrl(path).data.publicUrl;
}

export async function signedUrls(paths: string[]) {
  const { data, error } = await supabase.storage
    .from(privateBucket)
    .createSignedUrls(paths, SIGNED_URL_TTL_SECONDS);

  if (error) throwStorageError(error.message);
  if (!data) throwStorageError('No pudimos preparar los archivos. Inténtalo de nuevo.');

  const urls: Record<string, string> = {};
  for (const signedUrl of data) {
    if (!signedUrl.path || !signedUrl.signedUrl) throwStorageError('No pudimos preparar el archivo. Inténtalo de nuevo.');
    urls[signedUrl.path] = signedUrl.signedUrl;
  }
  return urls;
}

export async function withFreshSignedUrl<T>(path: string, load: (url: string) => Promise<T>): Promise<T> {
  const initialUrls = await signedUrls([path]);

  try {
    return await load(initialUrls[path]);
  } catch {
    const refreshedUrls = await signedUrls([path]);
    return load(refreshedUrls[path]);
  }
}

export async function fetchContent<T>(path: string): Promise<T | null> {
  const { data, error } = await supabase.storage.from(privateBucket).download(path);

  if (error) {
    if (error.statusCode === '404') return null;
    throwStorageError(error.message);
  }

  if (!data) return null;
  return JSON.parse(await data.text());
}

export async function saveContent<T>(path: string, data: T) {
  const content = JSON.stringify(data);
  if (content === undefined) throwStorageError('No pudimos preparar el contenido para guardarlo.');

  const { error } = await supabase.storage.from(privateBucket).upload(path, content, {
    upsert: true,
    contentType: 'application/json',
    cacheControl: '60',
  });
  if (error) throwStorageError(error.message);
}

export async function uploadFile(bucket: 'public-media' | 'private-content', path: string, file: File) {
  const { error } = await supabase.storage.from(bucket).upload(path, file, { upsert: true });
  if (error) throwStorageError(error.message);
}

export async function uploadImageVariants(
  bucket: 'public-media' | 'private-content',
  basePath: string,
  file: File,
  widths: readonly number[] = IMAGE_WIDTHS,
) {
  const dimensions = await getImageDimensions(file);

  for (const width of widths) {
    const image = await resizeToWebp(file, width);
    const { error } = await supabase.storage.from(bucket).upload(`${basePath}-${width}.webp`, image.blob, {
      upsert: true,
      contentType: 'image/webp',
      cacheControl: '3600',
    });
    if (error) throwStorageError(error.message);
  }

  return dimensions;
}
