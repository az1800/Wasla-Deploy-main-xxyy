import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// Import your actual function or use the one below
// import { SendRequestContract } from "../helperFunctions/SendRequestForFirmsListr";

// Updated function to match your backend endpoint
const SendRequestContract = async () => {
  try {
    const response = await fetch(
      "http://localhost:5003/api/account_firm/getContracts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      }
    );

    const data = await response.json();

    if (response.ok) {
      return data; // This will return the full response with message and data
    }
  } catch (error) {
    console.log(error);
    console.log("xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx");
    return "404";
  }
};

import {
  Search,
  Filter,
  MapPin,
  Star,
  Award,
  Users,
  Loader2,
  Calendar,
  DollarSign,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  X,
} from "lucide-react";
import axios from "axios";

export default function ContractsPages() {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const navigate = useNavigate();

  // Modal states
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [selectedContractId, setSelectedContractId] = useState(null);
  const [offerFormData, setOfferFormData] = useState({
    price: "",
    deadline: "",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchContracts();
  }, []);

  const fetchContracts = async () => {
    try {
      setLoading(true);
      const data = await SendRequestContract();
      console.log(data);
      if (data === "404") {
        setError("Failed to fetch contracts");
      } else {
        setContracts(data.data || []);
      }
    } catch (err) {
      setError("An error occurred while fetching contracts");
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "accepted":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "rejected":
        return <XCircle className="w-5 h-5 text-red-500" />;
      case "pending":
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const setOffer = async (requestID, offerData) => {
    const url = "http://localhost:5003/api/account_firm/addOffer";
    try {
      const response = await axios.post(
        url,
        {
          request: requestID,
          askedPrice: parseFloat(offerData.price),
          deadline: offerData.deadline,
          description: offerData.description,
        },
        { withCredentials: true }
      );
      if (response.status === 200) return 200;
      return 400;
    } catch (err) {
      console.log(err);
      throw err;
    }
  };

  const handleSetOfferClick = (contractId) => {
    setSelectedContractId(contractId);
    setOfferFormData({
      price: "",
      deadline: "",
      description: "",
    });
    setShowOfferModal(true);
  };

  const handleOfferSubmit = async (e) => {
    e.preventDefault();
    if (!selectedContractId) return;

    setSubmitting(true);
    try {
      const result = await setOffer(selectedContractId, offerFormData);
      if (result === 200) {
        // Success - close modal and refresh contracts
        setShowOfferModal(false);
        fetchContracts();
        alert("Offer submitted successfully!");
      } else {
        alert("Failed to submit offer. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting offer:", error);
      alert("An error occurred while submitting the offer.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleModalClose = () => {
    if (submitting) return; // Prevent closing while submitting
    setShowOfferModal(false);
    setSelectedContractId(null);
    setOfferFormData({
      price: "",
      deadline: "",
      description: "",
    });
  };

  const handleInputChange = (field, value) => {
    setOfferFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-800 border-green-200";
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch =
      contract.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.rejectionMessage
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || contract.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Safety check - if contracts is still not an array, don't render the main content
  if (!Array.isArray(contracts)) {
    console.error("Contracts is not an array:", contracts);
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Loading...
          </h2>
          <p className="text-gray-600">Preparing contracts data...</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-gray-600">Loading contracts...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchContracts}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Contracts</h1>
              <p className="text-gray-600 mt-1">
                set offers and view all pending contracts ({contracts.length}{" "}
                total)
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <FileText className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search contracts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Contracts Grid */}
        {filteredContracts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No contracts found
            </h3>
            <p className="text-gray-600">
              {contracts.length === 0
                ? "You don't have any contracts yet."
                : "No contracts match your current filters."}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredContracts.map((contract, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(contract.status)}
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                          contract.status
                        )}`}
                      >
                        {contract.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-500">
                      #{contract._id?.toString()?.slice(-6) || index + 1}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Description
                      </label>
                      <p className="text-gray-900 mt-1">
                        {contract.description || "No description provided"}
                      </p>
                    </div>

                    {contract.budget && (
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-gray-500">Budget:</span>
                        <span className="font-medium text-gray-900">
                          ${contract.budget.toLocaleString()}
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <label className="text-gray-500">Created</label>
                        <p className="font-medium text-gray-900">
                          {formatDate(contract.createdAt)}
                        </p>
                      </div>
                      <div>
                        <label className="text-gray-500">Updated</label>
                        <p className="font-medium text-gray-900">
                          {formatDate(contract.updatedAt)}
                        </p>
                      </div>
                    </div>

                    {contract.deadline && (
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-blue-600" />
                        <span className="text-sm text-gray-500">Deadline:</span>
                        <span className="font-medium text-gray-900">
                          {formatDate(contract.deadline)}
                        </span>
                      </div>
                    )}

                    {contract.rejectionMessage &&
                      contract.status === "rejected" && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                          <label className="text-sm font-medium text-red-800">
                            Rejection Reason
                          </label>
                          <p className="text-red-700 text-sm mt-1">
                            {contract.rejectionMessage}
                          </p>
                        </div>
                      )}
                  </div>

                  <div className="mt-6 pt-4 border-t flex justify-between">
                    <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                      View Details
                    </button>
                    {contract.status === "pending" && (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleSetOfferClick(contract._id)}
                          className="text-green-600 hover:text-green-800 font-medium text-sm"
                        >
                          Set Offer
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Offer Modal */}
      {showOfferModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                Submit Offer
              </h3>
              <button
                onClick={handleModalClose}
                disabled={submitting}
                className="text-gray-400 hover:text-gray-600 disabled:opacity-50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleOfferSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={offerFormData.price}
                  onChange={(e) => handleInputChange("price", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter offer price"
                  disabled={submitting}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Deadline
                </label>
                <input
                  type="date"
                  required
                  value={offerFormData.deadline}
                  onChange={(e) =>
                    handleInputChange("deadline", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={submitting}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  rows="4"
                  required
                  value={offerFormData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe your offer details..."
                  disabled={submitting}
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={handleModalClose}
                  disabled={submitting}
                  className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Offer"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
