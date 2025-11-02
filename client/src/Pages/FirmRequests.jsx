import Header from "../Components/Header";
import { displayRequests } from "../helperFunctions/DisplayFirmRequests"; 
import { useEffect, useState } from "react";
import { acceptRequest, rejectRequest } from "../helperFunctions/AcceptOrReject";

export default function FirmRequests() {
  const [offers, setOffers] = useState();
  let empty;

  useEffect(() => {
    const display = async () => {
      const data = await displayRequests();
      if (data !== "error") {
        setOffers(data.data); // now storing offers instead of requests
      } else {
        console.log("something went wrong!!!");
      }
    };
    display();
  }, []);

  const handleAccept = async (id) => {
    const confirmed = window.confirm("Are you sure you want to accept this request?");
    if (confirmed) {
      const res = await acceptRequest(id);
      if (res === 200) location.reload();
    }
  };

  const handleReject = async (id) => {
    const confirmed = window.confirm("Are you sure you want to reject this request?");
    if (confirmed) {
      const message = prompt("Please enter the reason");
      const res = await rejectRequest(id, message);
      if (res === 200) location.reload();
    }
  };

  if (offers && offers.length < 1) empty = "There are no offers";

  return (
    <>
      <Header />
      {empty && <h1 className="text-red-500 text-2xl font-bold text-center my-8">{empty}</h1>}

      {offers && offers.length > 0 && (
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold mb-6">My Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offers.map((offer) => (
              <div key={offer._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    {offer.request?.service?.name || "Offer"}
                  </h3>
                  <div className="text-gray-600 mb-4">
                    <p className="mb-1">
                      <span className="font-medium">Firm:</span>{" "}
                      {offer.request?.receiver?.name}
                    </p>
                    <p className="mb-1">
                      <span className="font-medium">Budget:</span> {offer.budget}{" "}
                      <span style={{ margin: "0 10px" }}></span>
                      <span className="font-medium">Actual price:</span>{" "}
                      {offer.request?.service?.price}
                    </p>
                    <p className="mb-1">
                      <span className="font-medium">Deadline:</span>{" "}
                      {offer.deadline || "N/A"}
                    </p>
                    <p className="mb-1">
                      <span className="font-medium">Description:</span>{" "}
                      {offer.description}
                    </p>
                  </div>
                  <div className="flex space-x-4 mt-4">
                    <button
                      onClick={() => handleAccept(offer.request)}
                      className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-md transition duration-200"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleReject(offer.request?._id)}
                      className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md transition duration-200"
                    >
                      Reject
                    </button>
                    <p className="mb-1">
                      <span className="font-medium">Status:</span>{" "}
                      {offer.request?.status}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
