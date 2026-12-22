export function getEventsForAge(events, age) {
  return events.filter((event) => age >= event.minAge && age <= event.maxAge);
}
