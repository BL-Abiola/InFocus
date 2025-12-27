import Settings from "./Settings";

export default function Header() {
  return (
    <div className="text-center pt-8 pb-4 relative">
      <h1 className="text-4xl font-bold font-headline text-foreground">
        ZenithFocus
      </h1>
      <p className="text-muted-foreground mt-1">Minimalist Productivity</p>
      <div className="accent-gradient mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent" />
      <div className="absolute top-4 right-4">
        <Settings />
      </div>
    </div>
  );
}
