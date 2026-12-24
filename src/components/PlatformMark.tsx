import Image from "next/image";

const platforms: Record<string, [string, string]> = {
  React: ["react", "TSX"],
  Vue: ["vuejs", "SFC"],
  Svelte: ["svelte", "Svelte 5"],
  Web: ["javascript", "JS"],
  "react-native": ["reactnative", "TSX"],
  swiftui: ["swift", "Swift"],
  compose: ["jetpackcompose", "Kotlin"],
  flutter: ["flutter", "Dart"],
};

export function platformFormat(id: string) {
  return platforms[id][1];
}

export function PlatformMark({ id, size = 16 }: { id: string; size?: number }) {
  return (
    <Image src={`/platforms/${platforms[id][0]}.svg`} alt="" width={size} height={size}
      className="inline-block shrink-0 align-middle" unoptimized />
  );
}
