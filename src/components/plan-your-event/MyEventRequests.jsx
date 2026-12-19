import { getEventRequests } from "@/lib/data";
import MyEventRequestsClient from "./MyEventRequestsClient";

const MyEventRequests = async () => {
  const requests = await getEventRequests();

  const formattedRequests = Array.isArray(requests)
    ? requests
        .filter((request) => request?._id)
        .map((request) => ({
          ...request,
          _id: request._id.toString(),
        }))
    : [];

  return <MyEventRequestsClient initialRequests={formattedRequests} />;
};

export default MyEventRequests;
