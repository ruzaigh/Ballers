/**
 * @param {{ children: React.ReactNode }} props
 */
export function PageWrapper({ children }) {
  return (
    <main className="px-4 pt-4 pb-24 min-h-screen max-w-2xl mx-auto">
      {children}
    </main>
  );
}
