import { Link } from "react-router-dom";

const HORIZONTAL_LOGO = "/brand/kas-logo-horizontal-color.svg";
const MARK_LOGO = "/brand/kas-logo-mark-color.svg";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <img
      src={MARK_LOGO}
      alt=""
      width={168}
      height={168}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

export function Logo({
  className = "",
  imgClassName = "h-10 w-auto sm:h-12 lg:h-14",
}: {
  className?: string;
  imgClassName?: string;
}) {
  return (
    <Link
      to="/"
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label="Kachemak Auto Specialties home"
    >
      <img
        src={HORIZONTAL_LOGO}
        alt=""
        width={647}
        height={168}
        className={imgClassName}
      />
    </Link>
  );
}
