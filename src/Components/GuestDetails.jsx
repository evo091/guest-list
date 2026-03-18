import { getAGuest } from "../FSConvention/API";
import { useState, useEffect } from "react";


export default function GuestDetails({ guestId, setGuestId }) {
  const [guest, setGuest] = useState();

  useEffect(() => {
    const getGuest = async () => {
      const data = await getAGuest(guestId);
      setGuest(data);
    };
    getGuest();
  }, [guestId]);

  if (!guest) return <p>Please wait...</p>

  return (
  <>
    <div className="guest-details">
      <h1>{guest.name}</h1>
      <h3>{guest.email}</h3>
      <h3>{guest.phone}</h3>
      <p>{guest.job}</p>
      <p>{guest.bio}</p>
      <div className="button">
        <button onClick={() => setGuestId()}>Back to Guest List</button>
      </div>
    </div>
  </>
  );
}
