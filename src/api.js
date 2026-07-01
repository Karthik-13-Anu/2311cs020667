// Import axios at the top
import axios from "axios";

// Define your API base URL
const BASE_URL = "http://4.224.186.213/evaluation-service/notifications";

// Mock fallback data
const mockNotifications = [
  { title: "Placement Drive", message: "Infosys hiring drive", notification_type: "Placement" },
  { title: "Exam Result", message: "Maths results published", notification_type: "Result" },
  { title: "Cultural Event", message: "Annual fest next week", notification_type: "Event" }
];

// Exported function to fetch notifications
export async function getNotifications(limit, page, type) {
  try {
    const res = await axios.get(BASE_URL, {
      params: { limit, page, notification_type: type },
    });
    return res.data.notifications;
  } catch (err) {
    console.warn("API unreachable, using mock data:", err.message);
    return mockNotifications;
  }
}
