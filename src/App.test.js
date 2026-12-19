import {render,screen,fireEvent} from "@testing-library/react";
import {Dishes} from "./pages/Menu";

test("filter menu and enquire about an item",()=>{
 render(<Dishes/>);
 fireEvent.click(screen.getByRole("button",{name:"Breakfast"}));
 expect(screen.queryByText("Fresh bread")).toBeNull();
 expect(screen.getByRole("link",{name:/Ask about Appam/}).href).toContain("Appam");
 fireEvent.click(screen.getByRole("button",{name:"All"}));
 expect(screen.getByText("Fresh bread")).toBeInTheDocument();
});
