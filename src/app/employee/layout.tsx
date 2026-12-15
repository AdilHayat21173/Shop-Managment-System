import { BottomNav } from "@/components/nav/bottom-nav";

export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/30">
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background px-4">
        <span className="font-semibold">Sales App</span>
        <span className="text-xs text-muted-foreground">Online</span>
      </header>
      <main className="mx-auto max-w-md p-4 pb-24">{children}</main>
      <BottomNav />
    </div>
  );
}