import { ReactNode } from "react";

export default function RootLayout({ children, }:{children:ReactNode}) {
  return (
    <html>
      <body>

        <nav>
          Home | About | Contact
        </nav>

        {children}

      </body>
    </html>
  );
}