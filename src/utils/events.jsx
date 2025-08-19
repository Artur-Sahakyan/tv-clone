export function sortEventList({ events }) {
  return [...events].sort((a, b) => {
    const aDate = a?.start_date ? new Date(a.start_date).getTime() : 0;
    const bDate = b?.start_date ? new Date(b.start_date).getTime() : 0;

    return aDate - bDate;
  });
}

export const createSocketEvent = ({ events, createdEvent }) => {
  return sortEventList({ events: [...events, createdEvent] });
};

export const deleteSocketEvent = ({ events, deletedEvent }) => {
  return events.filter(
    (event) => Number(event?.id) !== Number(deletedEvent?.id)
  );
};

export const updateSocketEvent = ({ events, updatedEvent }) => {
  const updatedEvents = events.map((event) => {
    const isSameEvent = Number(event?.id) === Number(updatedEvent?.id);
    return isSameEvent ? updatedEvent : event;
  });

  return sortEventList({ events: updatedEvents });
};
