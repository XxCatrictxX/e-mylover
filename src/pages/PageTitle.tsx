interface PageTitleProps {
  title: string;
}

export function PageTitle({ title }: PageTitleProps) {
  return <main className="min-h-dvh bg-surface px-gutter pt-6"><h1 className="font-serif text-xl font-medium text-ink">{title}</h1></main>;
}
