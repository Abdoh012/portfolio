import { MyName } from "./MyName";
import { Navigation } from "./Navigation";

export function NavBar() {
  return (
    <nav className="p-5 shadow center fixed z-50 bg-white w-full md:px-20 md:py-0">
      <div className="container space-between">
        <MyName />

        <Navigation />
      </div>
    </nav>
  );
}
