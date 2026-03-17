import {GuestContext} from "./FSConvention/ApiContext";
import {useContext} from 'react';
import AllGuests from './FSConvention/API'
import GuestDetails from "./Components/GuestDetails";

export default function App() {
  // const{allGuests, aGuest, setGuests, setAGuest} = useContext(GuestContext);
  const {selectedGuest} = useContext(GuestContext);

  return (
  <>
    <AllGuests/>
    {selectedGuest && <GuestDetails/>} 
  </>
  );
}
