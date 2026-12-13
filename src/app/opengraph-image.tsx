import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "IYANEXT: websites, software and automation by Seenivasan Iyappan";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    label: "Independent Developer & Digital Solutions Specialist",
    title: "I build digital experiences that move businesses forward.",
  });
}
