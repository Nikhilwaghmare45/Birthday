import MemoryJourney from "../MemoryJourney";

export default function MemoryJourneyExample() {
  return (
    <MemoryJourney onGoHome={() => console.log("Go home clicked")} />
  );
}
