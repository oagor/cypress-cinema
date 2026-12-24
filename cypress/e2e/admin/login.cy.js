describe("Логин в админку", () => {
  beforeEach(function () {
    cy.fixture("selectors").then((s) => {
      this.sel = s;
    });
    cy.fixture("loginData").then((d) => {
      this.data = d;
    });
    cy.visit("/admin/");
  });

  it("Успешный вход (happy path)", function () {
    cy.get(this.sel.login.email).type(this.data.happy.email);
    cy.get(this.sel.login.password).type(this.data.happy.password);
    cy.get(this.sel.login.submit).click();

    cy.url().should("include", "/admin/index.php");
    cy.contains(this.sel.text.adminOpened).should("be.visible");
  });

  it("Неуспешный вход (sad path)", function () {
    cy.get(this.sel.login.email).type(this.data.sad.email);
    cy.get(this.sel.login.password).type(this.data.sad.password);
    cy.get(this.sel.login.submit).click();

    cy.url().should("include", "/admin/scripts/authorization.php");
    cy.contains(this.sel.text.authError).should("be.visible");
    cy.contains(this.sel.text.adminOpened).should("not.exist");
  });
});
