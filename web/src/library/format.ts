export const bytes = (n: number) =>
  n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
export const dimensions = ({ width, height }: { width: number; height: number }) =>
  width ? width + ' × ' + height : '크기 미확인';
