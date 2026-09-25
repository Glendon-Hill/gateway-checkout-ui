export default function CheckoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Rich Dark Coffee bean background (#231f1e)
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#231f1e] px-0 sm:px-4 sm:py-8">
      <div className="flex h-screen w-full flex-col overflow-hidden bg-white shadow-2xl transition-all duration-300 rounded-none sm:h-auto sm:min-h-112.5 sm:max-w-140 sm:rounded-xl">
        {children}
      </div>
      <div className="hidden mt-6 text-center text-sm text-amber-100/60 sm:block">
        🔒 Secured by <strong className="text-amber-50">Gateway</strong>
      </div>
    </div>
  );
}


// change backgroud picture.