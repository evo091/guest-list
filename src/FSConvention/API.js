const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api/";
const COHORT = "2601-FTB-CT-WEB-PT-IAN";
const API = BASE + COHORT;


export async function getAllGuests() {
   try {
    const request = await fetch (API + "/guests")
    const response = await request.json();
    return response.data;
   } catch (e) {
    console.log(e)
    return [];
   }
}

export async function getAGuest(id) {
   try {
    const request = await fetch (API + "/guests/" + id)
    const response = await request.json();
    return response.data;
   } catch (e) {
    console.log(e)
    return null;
   }
}
    