declare module 'pdfmake/build/pdfmake' {
  const pdfMake: {
    vfs: Record<string, string>;
    fonts: Record<string, Record<string, string>>;
    createPdf(doc: Record<string, unknown>): { download(name: string, done?: () => void): void; getBlob(done: (blob: Blob) => void): void };
  };
  export default pdfMake;
}
