import "./globals.css";

export const metadata = {
  title: "MedRessources",
  description: "Plateforme de ressources médicales",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
