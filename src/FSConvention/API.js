const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api/";
const COHORT = "2601-FTB-CT-WEB-PT-IAN";
const API = BASE + COHORT;


const getAllGuests = async () => {
   try {
    const request = await fetch (API + "/guests")
    const response = await request.json();
    console.log(response);
   } catch (error) {
    console.log(error.message)
   }
}

const getAGuest = async (id) => {
   try {
    const request = await fetch (API + "/guests/" + id)
    const response = await request.json();
    console.log(response);
   } catch (error) {
    console.log(error.message)
   }
}

export const apiData = () => {
    return {getAllGuests, getAGuest}
}
    