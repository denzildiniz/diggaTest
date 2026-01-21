import FlipCard from "./FlipCard";
import PlaceholderCard from "./PlaceholderCard";
import { flipCards } from "@/constants/data";

const ShowGrid: React.FC = () => {
  return (
    <section className="bg-black py-24" aria-labelledby="show-grid-title">
      <div className="mx-auto max-w-[1240px] px-5">
        {/* Screen reader only heading for context */}
        <h2 id="show-grid-title" className="sr-only">
          Available shows
        </h2>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
        >
          {flipCards.map((card) =>
            card.type === "placeholder" ? (
              <div key={card.id} role="listitem">
                <PlaceholderCard />
              </div>
            ) : (
              <div key={card.id} role="listitem">
                <FlipCard {...card} />
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default ShowGrid;
