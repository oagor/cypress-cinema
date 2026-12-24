describe("Бронирование билетов", () => {
  it("Бронирует билет в доступный зал, название которого взято из админки", () => {
    cy.fixture("selectors").then((s) => {
      cy.fixture("loginData").then((d) => {
        cy.fixture("seats").then(({ count }) => {
          cy.visit("/admin/");
          cy.get(s.login.email).type(d.happy.email);
          cy.get(s.login.password).type(d.happy.password);
          cy.get(s.login.submit).click();

          cy.get(s.admin.hallDeleteButton).then(($buttons) => {
            const adminHalls = [...$buttons]
              .map((button) =>
                (button.getAttribute(s.admin.hallNameAttr) || "")
                  .trim()
                  .toLowerCase()
              )
              .filter(Boolean);

            cy.visit("/client/index.php");
            cy.get(s.main.seanceTime).should("exist");

            cy.get(s.main.hallBlock).then(($halls) => {
              const hall = [...$halls].find((block) => {
                const title = block
                  .querySelector(s.main.hallTitle)
                  .textContent.trim()
                  .toLowerCase();
                const hasActiveSeance =
                  block.querySelector(s.main.activeSeanceTime) !== null;
                return (
                  hasActiveSeance &&
                  adminHalls.some((name) => title.includes(name))
                );
              });

              expect(hall, "зал из админки с доступным сеансом").to.not.be
                .undefined;

              const hallTitle = hall
                .querySelector(s.main.hallTitle)
                .textContent.trim();

              cy.wrap(hall).find(s.main.activeSeanceTime).first().click();

              cy.get(s.booking.seatsWrapper)
                .find(s.booking.freeSeat)
                .should("have.length.at.least", count)
                .then(($free) => {
                  const chosen = [...$free].slice(0, count);

                  const expectedChairs = chosen
                    .map((chair) => {
                      const rowElement = chair.parentElement;
                      const rows = [...rowElement.parentElement.children];
                      const row = rows.indexOf(rowElement) + 1;
                      const seat = [...rowElement.children].indexOf(chair) + 1;
                      return `${row}/${seat}`;
                    })
                    .join(", ");

                  chosen.forEach((chair) => {
                    cy.wrap(chair).click();
                  });

                  cy.get(s.booking.acceptButton).click();

                  cy.contains(s.text.ticketsTitle).should("be.visible");
                  cy.get(s.ticket.chairs).should("have.text", expectedChairs);
                  cy.get(s.ticket.hall)
                    .first()
                    .should("contain.text", hallTitle);
                });
            });
          });
        });
      });
    });
  });
});