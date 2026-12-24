/**
 * @param {{ message?: string, children?: React.ReactNode }} props
 */
export function Splash({ message, children }) {
  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="text-4xl">⚽</span>
      {message && <p role="status" className="text-sm text-white/50">{message}</p>}
      {children}
    </div>
  );
}
