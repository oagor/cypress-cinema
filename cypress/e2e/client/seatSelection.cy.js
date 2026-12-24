describe("Выбор мест", () => {
  beforeEach(function () {
    cy.fixture("selectors").then((selectors) => {
      this.sel = selectors;
    });
    cy.visit("/client/index.php");
  });

  it("Кнопка брони активна только при выбранном месте", function () {
    const { main, booking } = this.sel;

    cy.get(main.dayTabs).eq(1).click();
    cy.get(main.activeSeanceTime).first().click();
    cy.get(booking.acceptButton).should("be.disabled");

    cy.get(booking.seatsWrapper).find(booking.freeSeat).first().as("seat");

    cy.get("@seat").click();
    cy.get("@seat").should("have.class", booking.selectedClass);
    cy.get(booking.acceptButton).should("be.enabled");

    cy.get("@seat").click();
    cy.get("@seat").should("not.have.class", booking.selectedClass);
    cy.get(booking.acceptButton).should("be.disabled");
  });
});
