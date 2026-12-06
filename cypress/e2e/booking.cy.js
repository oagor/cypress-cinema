describe("Бронирование билетов", () => {
  it("Бронирует билет в доступный зал, название которого взято из админки", () => {
    cy.fixture("selectors").then((s) => {
      cy.fixture("loginData").then((d) => {
        cy.fixture("seats").then((seats) => {
          // 1. Входим в админку
          cy.visit("/admin/");
          cy.get(s.login.email).type(d.happy.email);
          cy.get(s.login.password).type(d.happy.password);
          cy.get(s.login.submit).click();

          // 2. Берём названия залов из админки
          cy.get(s.admin.hallDeleteButton).then(($buttons) => {
            const adminHalls = [...$buttons]
              .map((button) =>
                (button.getAttribute(s.admin.hallNameAttr) || "")
                  .trim()
                  .toLowerCase()
              )
              .filter(Boolean);

            // 3. На главной ищем зал из админки с доступным сеансом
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

              // 4. Выбираем места из фикстуры
              seats.forEach((seat) => {
                cy.get(
                  `${s.booking.seatsWrapper} > :nth-child(${seat.row}) > :nth-child(${seat.seat})`
                ).click();
              });
              cy.get(s.booking.acceptButton).click();

              // 5. Проверяем страницу с билетом
              const expectedChairs = seats
                .map((seat) => `${seat.row}/${seat.seat}`)
                .join(", ");

              cy.contains(s.text.ticketsTitle).should("be.visible");
              cy.get(s.ticket.chairs).should("have.text", expectedChairs);
              cy.get(s.ticket.hall).first().should("contain.text", hallTitle);
            });
          });
        });
      });
    });
  });
});
