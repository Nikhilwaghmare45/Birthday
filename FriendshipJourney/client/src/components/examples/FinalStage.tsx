import FinalStage from "../FinalStage";
import img12 from "@assets/img12_1764222694790.jpeg";

export default function FinalStageExample() {
  return (
    <div className="p-8 bg-gradient-to-br from-pink-100 via-purple-50 to-yellow-50 min-h-[700px]">
      <div className="max-w-2xl mx-auto">
        <FinalStage
          stageNumber={11}
          totalStages={11}
          imageSrc={img12}
          text={`We Are Already In 2025 😲...

Wishing you a very Happy Birthday Mrunmayaaaa 🎂 🎉 🎈 🎁 . May Lord Khandoba Bless you with Offers Letters and Many more. Keep Pushing Hard. Many Good Wishes To You.. ✨️💫

🎉 "생일 축하해, 미룬마야! 오늘 하루가 행복으로 가득하고, 네 모든 꿈이 이루어지길 바랄게." 🎉`}
          onPrevious={() => console.log("Previous clicked")}
          hasPrevious={true}
        />
      </div>
    </div>
  );
}
