export function ToolTag({ label }: { label: string }) {
  return (
    <span className="inline-flex  items-center justify-center bg-[#f2edee] capitalize rounded-md px-2 py-0.5 text-xs font-medium w-fit h-fit whitespace-nowrap  overflow-hidden border-transparent">
      {label}
    </span>
  );
}
