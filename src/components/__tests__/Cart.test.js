import {
  act,
  fireEvent,
  render,
  screen,
  cleanup,
} from "@testing-library/react";
import RestaurantMenu from "../RestaurantMenu";
import Header from "../Header";
import MOCK_DATA from "../mocks/restaurantCardMenu.json";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import appStore from "../../utils/appStore";
import { BrowserRouter } from "react-router";
import Cart from "../Cart";
import { clearCart } from "../../utils/slices/cartSlice";

global.fetch = jest.fn(() => {
  return Promise.resolve({
    json: () => Promise.resolve(MOCK_DATA),
  });
});
describe("Cart integration test", () => {
  afterEach(() => {
    cleanup();
    appStore.dispatch(clearCart());
  });

  it("Should render restaurant Menu", async () => {
    await act(async () => render(<RestaurantMenu />));
    const accordionHeader = screen.getByText("Recommended (15)");
    expect(accordionHeader).toBeInTheDocument();
  });
  it("Should open accordion when click on header", async () => {
    await act(async () =>
      render(
        <BrowserRouter>
          <Provider store={appStore}>
            <Header />
            <RestaurantMenu />
          </Provider>
        </BrowserRouter>
      )
    );
    const accordionHeader = screen.getByText("Recommended (15)");
    expect(accordionHeader).toBeInTheDocument();

    fireEvent.click(accordionHeader);

    const cardItemList = screen.getAllByTestId("cardItems");
    expect(cardItemList.length).toBe(15);
  });

  it("Should add items in cart when click on add button", async () => {
    await act(async () =>
      render(
        <BrowserRouter>
          <Provider store={appStore}>
            <Header />
            <RestaurantMenu />
          </Provider>
        </BrowserRouter>
      )
    );
    const accordionHeader = screen.getByText("Recommended (15)");
    expect(accordionHeader).toBeInTheDocument();

    fireEvent.click(accordionHeader);

    const cardItemList = screen.getAllByTestId("cardItems");
    expect(cardItemList.length).toBe(15);

    const cartButton = screen.getAllByRole("button", { name: "Add +" });
    fireEvent.click(cartButton[0]);
    expect(screen.getByText("Cart - (1 items)")).toBeInTheDocument();
    fireEvent.click(cartButton[1]);
    expect(screen.getByText("Cart - (2 items)")).toBeInTheDocument();
  });

  it("Should load cart page", async () => {
    await act(async () =>
      render(
        <BrowserRouter>
          <Provider store={appStore}>
            <Header />
            <RestaurantMenu />
            <Cart />
          </Provider>
        </BrowserRouter>
      )
    );
    const accordionHeader = screen.getByText("Recommended (15)");
    expect(accordionHeader).toBeInTheDocument();

    fireEvent.click(accordionHeader);

    const cardItemList = screen.getAllByTestId("cardItems");
    expect(cardItemList.length).toBe(15);

    const cartButton = screen.getAllByRole("button", { name: "Add +" });
    fireEvent.click(cartButton[0]);
    expect(screen.getByText("Cart - (1 items)")).toBeInTheDocument();
    fireEvent.click(cartButton[1]);
    expect(screen.getByText("Cart - (2 items)")).toBeInTheDocument();
    expect(screen.getAllByTestId("cardItems").length).toBe(17);
  });
});
