/** What the colours and shapes mean. */
export default function TimelineKey() {
  return (
    <ul className="trip-key" aria-label="How to read the timeline">
      <li><span className="trip-key-bar" data-now="" />Still going</li>
      <li><span className="trip-key-bar" />Finished</li>
      <li><span className="trip-key-dot" />Award or result</li>
    </ul>
  );
}
