import type { PropsWithChildren } from "react";
import { View } from "react-native";

/** Roughly the size of a current iPhone. */
export function PhoneFrame({ children }: PropsWithChildren) {
  return (
    <View className="h-[852px] w-[393px] overflow-hidden rounded-[48px] border border-foreground/20">
      {children}
    </View>
  );
}
