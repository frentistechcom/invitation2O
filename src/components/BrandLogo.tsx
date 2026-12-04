import React from "react";

interface BrandLogoProps {
  /** Height classes controlling logo scale; width scales automatically via aspect ratio */
  className?: string;
  priority?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = "h-8 sm:h-9 w-auto",
  priority = false,
}) => {
  return (
    <span className="inline-flex items-center shrink-0 select-none">
      {/* Light mode logo (deep charcoal text + crimson accent) */}
      <picture className="block dark:hidden">
        <source srcSet="/images/invitation-card-maker-logo-light.webp" type="image/webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/invitation-card-maker-logo-light.png"
          alt="InvitationCardMaker.in - Free Online Indian Invitation Card Maker"
          width={228}
          height={61}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className={`${className} object-contain`}
        />
      </picture>

      {/* Dark mode logo (crisp white text + crimson accent) */}
      <picture className="hidden dark:block">
        <source srcSet="/images/invitation-card-maker-logo-dark.webp" type="image/webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/invitation-card-maker-logo-dark.png"
          alt="InvitationCardMaker.in - Free Online Indian Invitation Card Maker"
          width={228}
          height={61}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className={`${className} object-contain`}
        />
      </picture>
    </span>
  );
};
