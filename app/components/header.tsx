interface HeaderProps {
  text: string;
}

export default function Header({
  text,
}: HeaderProps) {
  return (
    <header className="mb-8 sm:mb-10">

      <div className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-600">
        AI Powered CRM Import
      </div>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
        {text}
      </h1>

      <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-500 sm:text-base">
        Upload a CSV file from any source and let AI intelligently identify,
        map, validate, and convert your data into the GrowEasy CRM format—
        making imports faster, cleaner, and error-free.
      </p>

    </header>
  );
}