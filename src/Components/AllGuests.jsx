import { useContext } from "react";
import { useGuest } from "../FSConvention/ApiContext";
import {apiData} from  "../FSConvention/API";
import { useEffect } from "react";
import data from "../data";

export default function AllGuests() {
    const {allGuests, setAllGuests, setSelectedGuest} = useContext(useGuest);
    const {getAllGuests} = apiData();
    useEffect( () => {
        const setGuest = async () => {
            const data = await getAllGuests();
            setAllGuests(data);
    }
    setGuest();
}, [data]);

return (
    <>
        <h1>Guest List</h1>
        <div>{allGuests.map(
            guest =>
                <h3 
                
                onClick={() => setSelectedGuest(guest)}
                >

                </h3>
        )}
        </div>
    </>
    )
}
