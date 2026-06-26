declare module 'pdf-parse' {
  interface PdfData {
    numpages: number
    numrender: number
    info: {
      PDFFormatVersion?: string
      IsAcroFormPresent?: boolean
      IsXFAPresent?: boolean
      Title?: string
      Author?: string
      Subject?: string
      Keywords?: string
      Creator?: string
      Producer?: string
      CreationDate?: string
      ModDate?: string
    }
    metadata: {
      metadata?: string
    }
    text: string
  }

  function pdfParse(data: Buffer): Promise<PdfData>
  export default pdfParse
}
