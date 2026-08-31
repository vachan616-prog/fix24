import React from "react";
import { Switch, Route, Router, useLocation } from "wouter";
import { AppProvider } from "./context/AppContext.jsx";
import { Layout } from "./components/Layout.jsx";
import { Overview } from "./pages/Overview.jsx";
import { BookRepair } from "./pages/BookRepair.jsx";
import { Calculator } from "./pages/Calculator.jsx";
import { TrackRepair } from "./pages/TrackRepair.jsx";
import { Warranty } from "./pages/Warranty.jsx";
import { Shield } from "./pages/Shield.jsx";
import { ReplaceItem } from "./pages/ReplaceItem.jsx";
import { Network } from "./pages/Network.jsx";
import { JoinPartner } from "./pages/JoinPartner.jsx";
import { Admin } from "./pages/Admin.jsx";
import { NotFound } from "./pages/NotFound.jsx";

function MainRoutes() {
  const [, setLocation] = useLocation();

  const handleGoBook = (applianceKey) => {
    setLocation(applianceKey ? `/book?appliance=${applianceKey}` : "/book");
  };

  const applianceParam =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("appliance")
      : null;

  return (
    <Layout>
      <Switch>
        <Route path="/">
          <Overview goBook={handleGoBook} />
        </Route>

        <Route path="/book">
          <BookRepair initialAppliance={applianceParam || undefined} />
        </Route>

        <Route path="/calculator">
          <Calculator />
        </Route>

        <Route path="/track">
          <TrackRepair />
        </Route>

        <Route path="/warranty">
          <Warranty />
        </Route>

        <Route path="/shield">
          <Shield />
        </Route>

        <Route path="/replace">
          <ReplaceItem />
        </Route>

        <Route path="/network">
          <Network />
        </Route>

        <Route path="/join-partner">
          <JoinPartner />
        </Route>

        <Route path="/admin">
          <Admin />
        </Route>

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router base="/">
        <MainRoutes />
      </Router>
    </AppProvider>
  );
}
