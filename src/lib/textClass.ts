import { cn } from "./cn";

/** Odstępy i wygląd zwykłych znaczników w treści. Element z `data-preview`, np. żywy przykład, zostaje bez zmian. */
export const textClass = cn(
	"leading-7 text-foreground/80 [&>*+*]:mt-5 [&>h2]:mt-12 [&>h3]:mt-8 [&>section]:mt-14 [&>:first-child]:mt-0",
	"[&>ul]:list-disc [&>ol]:list-decimal [&>:is(ul,ol)]:space-y-2 [&>:is(ul,ol)]:pl-5 [&>:is(ul,ol)]:marker:text-muted-foreground",
	"[&_:is(p,li,td,dd):not([data-preview]_*)>code]:rounded-md [&_:is(p,li,td,dd):not([data-preview]_*)>code]:bg-foreground/8 [&_:is(p,li,td,dd):not([data-preview]_*)>code]:px-1.5 [&_:is(p,li,td,dd):not([data-preview]_*)>code]:py-0.5 [&_:is(p,li,td,dd):not([data-preview]_*)>code]:font-mono [&_:is(p,li,td,dd):not([data-preview]_*)>code]:text-[0.85em] [&_:is(p,li,td,dd):not([data-preview]_*)>code]:wrap-break-word [&_:is(p,li,td,dd):not([data-preview]_*)>code]:text-foreground",
	"[&_:is(p,li):not([data-preview]_*)>a]:text-foreground [&_:is(p,li):not([data-preview]_*)>a]:underline [&_:is(p,li):not([data-preview]_*)>a]:underline-offset-4",
);
