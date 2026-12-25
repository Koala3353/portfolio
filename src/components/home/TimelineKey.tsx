/** What the colours and shapes mean. */
export default function TimelineKey({ className = "" }: { className?: string }) {
  return (
    <ul className={`trip-key ${className}`} aria-label="How to read the timeline">
      <li><span className="trip-key-bar" data-now="" />Still going</li>
      <li><span className="trip-key-bar" />Finished</li>
      <li><span className="trip-key-dot" />Award or result</li>
    </ul>
  );
}
