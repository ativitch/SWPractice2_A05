import Image from "next/image";
import InteractiveCard from "./InteractiveCard";

type CardProps = {
  venueName: string;
  imgSrc: string;
};

export default function Card({ venueName, imgSrc }: CardProps) {
  return (
    <InteractiveCard contentName={venueName}>
      <div className="relative w-full h-[70%]">
        <Image
          src={imgSrc}
          alt={venueName}
          fill
          className="object-cover"
        />
      </div>

      <div className="w-full h-[30%] p-[10px]">
        <h2 className="text-base text-gray-800">{venueName}</h2>
      </div>
    </InteractiveCard>
  );
}