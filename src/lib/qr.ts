import { create } from 'qrcode';
import type { BitMatrix } from 'qrcode';

export interface QrCode {
  size: number;
  path: string;
}

// No quiet zone in the path, the page keeps at least 4 modules of clear space around the code.
export const getQrCode = (url: string): QrCode => {
  const { modules } = create(url, { errorCorrectionLevel: 'M' });
  const indexes = Array.from({ length: modules.size }, (_, index) => index);

  return {
    size: modules.size,
    path: indexes.map((row) => rowPath(modules, indexes, row)).join(''),
  };
};

const rowPath = (modules: BitMatrix, indexes: number[], row: number): string =>
  indexes
    .filter((column) => 1 === modules.get(row, column))
    .map((column) => `M${column.toString()} ${row.toString()}h1v1h-1z`)
    .join('');
