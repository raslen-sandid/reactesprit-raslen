import { Outlet } from "react-router-dom";
import { Suspense } from "react";
import NavigationBar from "./NavigationBar";

function RootLayout() {
  return (
    <>
      <NavigationBar />
      <div className="container mt-4">
        <Suspense fallback={<h3>Loading...</h3>}>
          <Outlet />
        </Suspense>
      </div>
    </>
  );
}

export default RootLayout;
