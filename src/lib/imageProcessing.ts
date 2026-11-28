import { WEBP_QUALITY } from '../config/constants';

const webpError = 'Este navegador no puede preparar imágenes. Usa Chrome, Edge o Firefox en computadora.';

export interface ProcessedImage {
  blob: Blob;
  width: number;
  height: number;
}

export async function getImageDimensions(file: File) {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const dimensions = { width: bitmap.width, height: bitmap.height };
  bitmap.close();
  return dimensions;
}

export async function resizeToWebp(file: File, width: number): Promise<ProcessedImage> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const targetWidth = Math.min(bitmap.width, width);
  const targetHeight = Math.round((bitmap.height / bitmap.width) * targetWidth);
  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const context = canvas.getContext('2d');

  if (!context) {
    bitmap.close();
    throw new Error(webpError);
  }

  context.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/webp', WEBP_QUALITY);
  });

  if (!blob || blob.type !== 'image/webp') {
    throw new Error(webpError);
  }

  return { blob, width: targetWidth, height: targetHeight };
}
