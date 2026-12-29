import { MyName } from "@/shared/components/navigation/MyName";
import { Navigation } from "@/shared/components/navigation/Navigation";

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
