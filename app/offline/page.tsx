export const dynamic = "force-static";

export default function OfflinePage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
        You&apos;re offline
      </h1>
      <p className="mt-2 max-w-sm text-zinc-600 dark:text-zinc-400">
        This page isn&apos;t available without a connection. Reconnect and try
        again.
      </p>
    </div>
  );
}
