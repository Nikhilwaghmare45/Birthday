import BirthdayDecorations from "../BirthdayDecorations";

export default function BirthdayDecorationsExample() {
  return (
    <div className="relative w-full h-[400px] bg-gradient-to-br from-pink-100 via-purple-50 to-yellow-50 overflow-hidden">
      <BirthdayDecorations />
      <div className="relative z-10 flex items-center justify-center h-full">
        <p className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Pacifico', cursive" }}>
          Floating balloons and confetti!
        </p>
      </div>
    </div>
  );
}
