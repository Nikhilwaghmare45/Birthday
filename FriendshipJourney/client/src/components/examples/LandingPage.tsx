import LandingPage from "../LandingPage";

export default function LandingPageExample() {
  return (
    <LandingPage onCorrectAnswer={() => console.log("Correct answer selected!")} />
  );
}
