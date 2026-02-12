import Image from "next/image";
import cn from "classnames";
import s from "./Logo.module.scss";
import type { LogoProperties, Sizes } from "@/types/components.types";

export default function Logo(props: LogoProperties) {
  const style = {
    S: s["pk-logo--S"],
    M: s["pk-logo--M"],
    L: s["pk-logo--L"],
  }[props.size];

  return (
    <Image
      className={cn(style, s["pk-logo"])}
      src="/logo.png"
      alt="Platomico"
      width={444}
      height={115}
      priority
    />
  );
}
