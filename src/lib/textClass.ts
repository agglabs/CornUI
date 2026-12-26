import { cn } from "./cn";

/** Odstępy i wygląd zwykłych znaczników w treści. */
export const textClass = cn(
	"leading-7 text-foreground/80 [&>*+*]:mt-5 [&>h2]:mt-12 [&>h3]:mt-8 [&>section]:mt-14 [&>:first-child]:mt-0",
	"[&>ul]:list-disc [&>ol]:list-decimal [&>:is(ul,ol)]:space-y-2 [&>:is(ul,ol)]:pl-5 [&>:is(ul,ol)]:marker:text-muted-foreground",
	"[&_:is(p,li,td,dd)>code]:rounded-md [&_:is(p,li,td,dd)>code]:bg-foreground/8 [&_:is(p,li,td,dd)>code]:px-1.5 [&_:is(p,li,td,dd)>code]:py-0.5 [&_:is(p,li,td,dd)>code]:font-mono [&_:is(p,li,td,dd)>code]:text-[0.85em] [&_:is(p,li,td,dd)>code]:wrap-break-word [&_:is(p,li,td,dd)>code]:text-foreground",
	"[&_:is(p,li)>a]:text-foreground [&_:is(p,li)>a]:underline [&_:is(p,li)>a]:underline-offset-4",
);
