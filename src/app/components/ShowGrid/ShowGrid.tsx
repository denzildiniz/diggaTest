import FlipCard from "@/app/components/FlipCard";
import PlaceholderCard from "@/app/components/PlaceholderCard";
import { flipCards } from "@/app/constants/data";

const ShowGrid: React.FC = () => {
  return (
    <section className="bg-black py-24">
      <div className="mx-auto max-w-[1240px] px-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {flipCards.map((card) =>
            card.type === "placeholder" ? (
              <PlaceholderCard key={card.id} />
            ) : (
              <FlipCard key={card.id} {...card} />
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default ShowGrid;
