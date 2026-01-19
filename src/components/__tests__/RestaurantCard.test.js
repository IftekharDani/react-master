import RestaurantCard, { withPromotedLabel } from "../RestaurantCard";
import { render, screen } from "@testing-library/react";
import CARD_MOCK from "../mocks/restarantCardMock.json";
import "@testing-library/jest-dom";
describe("Restaurant Card", () => {
  it("Should render Card component with props data", () => {
    render(<RestaurantCard resData={CARD_MOCK} />);
    const cardRender = screen.getByText(`Banerjee'S Alfa Restaurant`);
    expect(cardRender).toBeInTheDocument();
  });

  it("Should render Card component with promoted label", () => {
    // Create the enhanced component
    const PromotedRestaurantCard = withPromotedLabel(RestaurantCard);

    // Render with the same props you use for the RestaurantCard test
    render(<PromotedRestaurantCard resData={CARD_MOCK} />);
    expect(screen.getByText(/Promoted/i)).toBeInTheDocument();
  });
});
