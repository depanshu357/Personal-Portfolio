import { notFound } from "next/navigation";

export const metadata = {
  title: "Admin | Portfolio",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  notFound();
}
