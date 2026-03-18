import { useState } from "react";
import { useEffect } from "react";
import { getAllGuests } from "../FSConvention/API"

export default function AllGuests({ setGuestId }) {
    const [allGuests, setAllGuests] = useState([]);

    useEffect(() => {
        const getGuestList = async () => {
            const data = await getAllGuests();
            setAllGuests(data);
        };
        getGuestList();
    }, []);

return (
    <>
        <div className="guest-list">
            <h1>Guest List</h1>
            <table className="guest-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {allGuests.map((guest) => (
                        <tr className="details" key={guest.id} onClick={() => setGuestId(guest.id)}>
                            <td>{guest.name}</td>
                            <td>{guest.email}</td>
                            <td>{guest.phone}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <p id="select">Please select a guest to see more details.</p>
        </div>
    </>
    )
}