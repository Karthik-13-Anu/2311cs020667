import React, { useEffect, useState } from "react";
import { getNotifications } from "../api";
import { List, ListItem, ListItemText, Typography } from "@mui/material";

function PriorityNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getNotifications(10, 1, "priority");
        // Sort by priority: Placement > Result > Event
        const sorted = data.sort((a, b) => {
          const order = { Placement: 1, Result: 2, Event: 3 };
          return order[a.notification_type] - order[b.notification_type];
        });
        setNotifications(sorted);
      } catch (err) {
        setError("Failed to fetch priority notifications");
      }
    }
    fetchData();
  }, []);

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  return (
    <List>
      {notifications.map((n, i) => (
        <ListItem key={i}>
          <ListItemText
            primary={n.title}
            secondary={n.message || n.notification_type}
          />
        </ListItem>
      ))}
    </List>
  );
}

export default PriorityNotifications;
