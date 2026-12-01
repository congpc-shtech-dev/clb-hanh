import QRCode from "qrcode";

export async function generateQrSvg(url: string, color: string): Promise<string> {
  return QRCode.toString(url, {
    type: "svg",
    margin: 1,
    width: 160,
    errorCorrectionLevel: "M",
    color: {
      dark: color,
      light: "#FFFFFF",
    },
  });
}
