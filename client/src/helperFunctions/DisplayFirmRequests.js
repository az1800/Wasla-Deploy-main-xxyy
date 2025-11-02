import axios from "axios";

export async function displayRequests() {
  const url = "http://localhost:5003/api/account_firm/getAccountFirmRequests";
  try {
    const response = await axios.post(url, {}, { withCredentials: true });

    if (response.status === 200) {
      return response.data;
    } else {
      return "error";
    }
  } catch (err) {
    console.error(err);
    return "error";
  }
}
