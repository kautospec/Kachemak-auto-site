import { PrimaryLink } from "../components/Buttons";
import { PageHero } from "../components/SectionHeading";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 lg:px-8 lg:pt-24">
      <PageHero
        kicker="Off the map"
        title="Page not"
        accent="found"
        body="That route is not on this site. Head back to the shop home or send a quote request."
      />
      <div className="mt-8">
        <PrimaryLink to="/">Back to home</PrimaryLink>
      </div>
    </div>
  );
}
