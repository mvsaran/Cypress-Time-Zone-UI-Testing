describe('Time Zone UI Tests', () => {

    // Helper to set timezone using CDP
    const setTimezone = (timezoneId) => {
        return Cypress.automation('remote:debugger:protocol', {
            command: 'Emulation.setTimezoneOverride',
            params: {
                timezoneId: timezoneId
            }
        });
    };

    beforeEach(() => {
        cy.visit('http://localhost:3000');
    });

    it('Example: Displays (approx) local time by default', () => {
        // Reset timezone to default (empty string)
        setTimezone('');
        cy.reload();
        cy.get('#timezone-display').invoke('text').should('not.be.empty');
    });

    it('Displays UTC time when timezone is overridden to UTC', () => {
        setTimezone('Etc/UTC');
        cy.reload(); // Reload to apply the timezone change

        // Verify timezone display from Intl
        cy.get('#timezone-display').should('contain', 'UTC');
    });

    it('Displays New York time (America/New_York)', () => {
        setTimezone('America/New_York');
        cy.reload();

        cy.get('#timezone-display').should('contain', 'America/New_York');
    });

    it('Displays Tokyo time (Asia/Tokyo)', () => {
        setTimezone('Asia/Tokyo');
        cy.reload();

        cy.get('#timezone-display').should('contain', 'Asia/Tokyo');
    });
});
