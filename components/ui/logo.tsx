import * as React from "react";

export interface ScrimViewerLogoProps extends React.SVGProps<SVGSVGElement> {
  /** Width and height of the icon mark in pixels (or any CSS unit). */
  size?: number | string;
  /** Primary play triangle color (default: esports crimson). */
  primaryColor?: string;
  /** Secondary synced play triangle color (default: electric indigo). */
  secondaryColor?: string;
  /** Renders both triangles using `currentColor` for single-tone UIs. */
  monochrome?: boolean;
  /** Optional accessibility label. */
  title?: string;
}

/**
 * Minimalist Scrim-Viewer brand mark symbolizing synchronized dual YouTube
 * playback for esports teams.
 */
export function ScrimViewerLogo({
  size = 48,
  primaryColor = "#FF334B",
  secondaryColor = "#6366F1",
  monochrome = false,
  title = "Scrim-Viewer Logo",
  className,
  ...props
}: ScrimViewerLogoProps) {
  const titleId = React.useId();
  const leftFill = monochrome ? "currentColor" : primaryColor;
  const rightFill = monochrome ? "currentColor" : secondaryColor;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      role="img"
      aria-labelledby={title ? titleId : undefined}
      aria-hidden={title ? undefined : true}
      className={className}
      {...props}
    >
      {title ? <title id={titleId}>{title}</title> : null}
      <path
        fill={leftFill}
        d="M 64 155 A 26 26 0 0 1 103.11 132.55 L 276.11 233.55 A 26 26 0 0 1 276.11 278.45 L 103.11 379.45 A 26 26 0 0 1 64 357 Z"
      />
      <path
        fill={rightFill}
        fillOpacity={monochrome ? 0.65 : undefined}
        d="M 223 155 A 26 26 0 0 1 262.11 132.55 L 435.11 233.55 A 26 26 0 0 1 435.11 278.45 L 262.11 379.45 A 26 26 0 0 1 223 357 L 223 325.67 L 283.17 290.54 A 40 40 0 0 0 283.17 221.46 L 223 186.33 Z"
      />
    </svg>
  );
}

export default ScrimViewerLogo;
