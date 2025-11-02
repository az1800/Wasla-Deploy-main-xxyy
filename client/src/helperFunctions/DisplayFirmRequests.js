import axios from "axios";

export async function displayRequests() {
  const url = "https://wasla-deploy.onrender.com/api/account_firm/getAccountFirmRequests";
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
