describe("Главная страница", () => {
  beforeEach(function () {
    cy.fixture("selectors").then((selectors) => {
      this.sel = selectors.main;
    });
    cy.visit("/client/index.php");
  });

  it("Показывает 7 дней для бронирования", function () {
    cy.get(this.sel.dayTabs).should("have.length", 7);
  });

  it("Первый день в списке это сегодня", function () {
    cy.get(this.sel.dayTabs)
      .first()
      .should("have.class", "page-nav__day_today");
  });

  it("Показывает фильмы с названиями", function () {
    cy.get(this.sel.movie).should("have.length.greaterThan", 0);
    cy.get(this.sel.movieTitle).first().should("not.be.empty");
  });

  it("У каждого зала есть название и сеансы", function () {
    cy.get(this.sel.hallBlock).should("have.length.greaterThan", 0);
    cy.get(this.sel.hallTitle).first().should("not.be.empty");
    cy.get(this.sel.seanceTime).should("have.length.greaterThan", 0);
  });
});
