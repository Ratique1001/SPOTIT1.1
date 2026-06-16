import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function AnalyticsProvider({ children }: Props) {
  return <>{children}</>;
}
