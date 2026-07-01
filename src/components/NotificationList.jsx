import React, { useEffect, useState } from "react";
import { getNotifications } from "../api";
import { List, ListItem, ListItemText, Typography } from "@mui/material";

function NotificationList() {
  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getNotifications(10, 1, "all");
        setNotifications(data);
      } catch (err) {
        setError("Failed to fetch notifications");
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
        primary={n.title || n.Type}   
        secondary={n.message || n.Message || n.notification_type}
      />
    </ListItem>
  ))}
</List>

  );
}

export default NotificationList;
