import Link from "next/link";
import Image from "next/image";

interface Props {
  title: string;
  image: string;
  slug: string;
  date: string;
  time: string;
  location: string;
}

const EventCard = ({ title, image, slug, date, time, location }: Props) => {
  return (
    <Link href={`/events/${slug}`} className="event-card">
      <img
        src={image}
        alt={title}
        className="poster"
        width={410}
        height={300}
      />

      <div className="flex flex-row gap-2">
        <img src="/icons/pin.svg" alt="Location" width={14} height={14} />
        <p className="location">{location}</p>
      </div>
      <h3 className="title">{title}</h3>
      <div className="datetime">
        <div>
          <img src="/icons/calendar.svg" alt="date" width={14} height={14} />
          <p className="time">{date}</p>
        </div>
        <div>
          <img src="/icons/clock.svg" alt="time" width={14} height={14} />
          <p className="time">{time}</p>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
