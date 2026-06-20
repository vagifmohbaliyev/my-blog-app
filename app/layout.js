import '@/styles/globals.css';

export const metadata = {
  title: 'My Blog App',
  description: 'Blog CRUD App',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
