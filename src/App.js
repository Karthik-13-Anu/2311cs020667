import React from "react";
import NotificationList from "./components/NotificationList";
import PriorityNotifications from "./components/PriorityNotifications";
import { Tabs, Tab, Box } from "@mui/material";

function App() {
  const [tab, setTab] = React.useState(0);

  return (
    <Box sx={{ width: "100%" }}>
      <Tabs value={tab} onChange={(e, v) => setTab(v)} centered>
        <Tab label="All Notifications" />
        <Tab label="Priority Notifications" />
      </Tabs>
      {tab === 0 && <NotificationList />}
      {tab === 1 && <PriorityNotifications />}
    </Box>
  );
}

export default App;
