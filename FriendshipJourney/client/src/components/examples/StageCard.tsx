import StageCard from "../StageCard";
import img1 from "@assets/img1_1764219443808.jpeg";

export default function StageCardExample() {
  return (
    <div className="p-8 bg-gradient-to-br from-pink-100 via-purple-50 to-yellow-50 min-h-[600px]">
      <div className="max-w-2xl mx-auto">
        <StageCard
          stageNumber={1}
          totalStages={12}
          imageSrc={img1}
          text="Here We go, It Was me Who Texted you for the First time 😌. Scale na mazi hoti na tuzi hoti but maybe apla bolna exchange whyla pahije mhun cha tinni janma ghetla asava 😂...."
          isUnlocked={true}
          isActive={true}
          onNext={() => console.log("Next clicked")}
          onPrevious={() => console.log("Previous clicked")}
          hasNext={true}
          hasPrevious={false}
        />
      </div>
    </div>
  );
}
