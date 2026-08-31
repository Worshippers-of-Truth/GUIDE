import { GuideDoor } from "@/components/door";

export const metadata = {
  title: "This guide is held",
  robots: { index: false, follow: false },
};

export default function HeldPage() {
  return <GuideDoor />;
}
