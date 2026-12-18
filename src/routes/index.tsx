import { createFileRoute } from "@tanstack/react-router";
import { JournalScreen } from "@/components/journal-app";
import { pageHead } from "@/lib/page-meta";

export const Route = createFileRoute("/")({
  head: () => pageHead("Today", "A gentle daily journal for reflection, small wins, and shared moments."),
  component: () => <JournalScreen view="today" />,
});
