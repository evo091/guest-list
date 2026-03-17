import { useContext, createContext, useState } from 'react';

const GuestContext = createContext();

export const GuestProvider = ({children}) => {
    const [allGuests, setAllGuests] = useState([]);
    const [aGuest, setAGuest] = useState();
    const [selectedGuest, setSelectedGuest] = useState();


const guestContextValue = {
    allGuests,
    aGuest,
    setAllGuests,
    setAGuest,
    selectedGuest,
    setSelectedGuest,
};

  return (
  <>
    <GuestContext guestContextValue={guestContextValue}>
        {children}
    </GuestContext>
  </>
  );
}

export const useGuest = () => {
    return useContext(GuestContext);
}