//import {useGuest} from "./FSConvention/ApiContext";
import { useState } from "react";
import GuestDetails from "./Components/GuestDetails";
import AllGuests from "./Components/AllGuests"

export default function App() {

  const [guestId, setGuestId] = useState();

  return (
  <>
    <main>
      {guestId ? (
        <GuestDetails guestId={guestId} setGuestId={setGuestId} />
      ) : (
        <AllGuests setGuestId={setGuestId} />
      )}
    </main>
  </>
  );
}

//<ApiData/>