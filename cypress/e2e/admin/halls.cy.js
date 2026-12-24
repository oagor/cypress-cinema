describe("Панель администратора", () => {
  beforeEach(function () {
    cy.fixture("selectors").then((selectors) => {
      this.sel = selectors;

      cy.fixture("loginData").then((data) => {
        cy.visit("/admin/");
        cy.get(selectors.login.email).type(data.happy.email);
        cy.get(selectors.login.password).type(data.happy.password);
        cy.get(selectors.login.submit).click();
      });
    });
  });

  it("Показывает разделы управления", function () {
    this.sel.text.adminSections.forEach((section) => {
      cy.contains(section).should("be.visible");
    });
  });

  it("Показывает залы с названиями", function () {
    const { hallDeleteButton, hallNameAttr } = this.sel.admin;

    cy.get(hallDeleteButton).should(($buttons) => {
      const names = [...$buttons]
        .map((button) => (button.getAttribute(hallNameAttr) || "").trim())
        .filter(Boolean);

      expect(names, "залы с названиями").to.not.be.empty;
    });
  });
});
