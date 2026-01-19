import Body from "../Body";
import { act, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import MOCK_LIST from "../mocks/restaurantCardListMock.json";
import { BrowserRouter } from "react-router";

global.fetch = jest.fn(() => {
  return Promise.resolve({
    json: () => {
      return Promise.resolve(MOCK_LIST);
    },
  });
});
describe("Search Functionality", () => {
  it("Should render search button", async () => {
    await act(async () =>
      render(
        <BrowserRouter>
          <Body />
        </BrowserRouter>
      )
    );
    const cardsBeforeSearch = screen.getAllByTestId("restCard");
    expect(cardsBeforeSearch.length).toBe(57);
    const searchButton = screen.getByRole("button", { name: "search" });
    const searchInput = screen.getByTestId("inputText");
    fireEvent.change(searchInput, { target: { value: "biryani" } });
    fireEvent.click(searchButton);
    const cards = screen.getAllByTestId("restCard");
    expect(searchButton).toBeInTheDocument();
    expect(cards.length).toBe(8);
  });

  it("Should render top rated restaurant when click on button", async () => {
    await act(async () =>
      render(
        <BrowserRouter>
          <Body />
        </BrowserRouter>
      )
    );
    const cardsBeforeSearch = screen.getAllByTestId("restCard");
    expect(cardsBeforeSearch.length).toBe(57);
    const topRatedButton = screen.getByRole("button", {
      name: "Top Rated Restaurant",
    });
    fireEvent.click(topRatedButton);
    const cards = screen.getAllByTestId("restCard");
    expect(cards.length).toBe(12);
  });
});
