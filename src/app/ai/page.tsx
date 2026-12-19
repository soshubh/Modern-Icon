import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Machine } from "./Machine";

export const metadata = { title: "Machine · Modern Icon" };

export default function AiGuide({ searchParams }: PageProps<"/ai">) {
  return (
    <Suspense fallback={null}>
      <AiView searchParams={searchParams} />
    </Suspense>
  );
}

async function AiView({ searchParams }: Pick<PageProps<"/ai">, "searchParams">) {
  const { view } = await searchParams;
  if (view === "documentation") redirect("/documentation");
  return <Machine origin="" />;
}
