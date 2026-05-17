import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type BaseProps = {
  children: ReactNode;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
  icon?: ReactNode;
};

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkButtonProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type Props = ButtonProps | LinkButtonProps;

const variants = {
  solid:
    "bg-gold-500 text-brand-900 border border-transparent hover:bg-gold-600 hover:text-brand-900",
  outline:
    "border border-gold-500 text-cream-50 hover:bg-gold-500/10 hover:border-gold-600",
  ghost: "text-cream-100 hover:text-gold-400",
};

function ButtonContent({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return (
    <>
      {icon ? <span className="mr-3 inline-flex items-center">{icon}</span> : null}
      {children}
    </>
  );
}

export default function Button({
  children,
  variant = "outline",
  className,
  icon,
  ...props
}: Props) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.26em] transition duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400";

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props;
    return (
      <a
        className={clsx(baseStyles, variants[variant], className)}
        href={href}
        {...(anchorProps as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        <ButtonContent icon={icon}>{children}</ButtonContent>
      </a>
    );
  }

  return (
    <button
      className={clsx(baseStyles, variants[variant], className)}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      <ButtonContent icon={icon}>{children}</ButtonContent>
    </button>
  );
}
