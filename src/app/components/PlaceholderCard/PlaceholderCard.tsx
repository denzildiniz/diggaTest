import Button from "../ui/Button";

const PlaceholderCard: React.FC = () => {
  return (
    <div className="flex w-full h-[360px] flex-col items-center justify-center rounded-xl bg-[#000] text-white py-11">
      <div className="mb-4 flex gap-2">
        <Button className="rounded-full bg-white border border-white px-3 py-2 text-sm leading-[150%] font-medium text-black">
          Top Shows
        </Button>
        <Button  variant="outlined" className="rounded-full border border-white/30 px-3 py-2 text-sm font-normal leading-[150%] text-white/60 hover:bg-white">
          Upcoming
        </Button>
      </div>
      <h2 className="text-[64px] leading-[150%] font-semibold">
        SEPT <br /> 2025
      </h2>
      <Button variant="filled" className="mt-6 px-6 py-2 text-white text-xl leading-[150%] font-normal">
        View All
      </Button>
    </div>
  );
};

export default PlaceholderCard;
