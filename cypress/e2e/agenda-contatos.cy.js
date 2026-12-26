describe('Agenda de contatos', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  function adicionarContato(nome, email, telefone) {
    cy.get('input[placeholder="Nome"]').type(nome);
    cy.get('input[placeholder="E-mail"]').type(email);
    cy.get('input[placeholder="Telefone"]').type(telefone);
    cy.contains('button', 'ADICIONAR').click();
  }

  it('Deve incluir um contato', () => {
    adicionarContato('Ian Felipe', 'ian@email.com', '41999999999');

    cy.contains('Ian Felipe').should('be.visible');
    cy.contains('ian@email.com').should('be.visible');
  });

  it('Deve alterar um contato', () => {
    adicionarContato('Contato Original', 'original@email.com', '41111111111');

    cy.contains('Contato Original')
      .parents()
      .contains('button', 'EDITAR')
      .first()
      .click();

    cy.get('input[placeholder="Nome"]').clear().type('Contato Alterado');
    cy.contains('button', 'SALVAR').click();

    cy.contains('Contato Alterado').should('be.visible');
    cy.contains('Contato Original').should('not.exist');
  });

  it('Deve remover um contato', () => {
    adicionarContato('Contato Remover', 'remover@email.com', '41222222222');

    cy.contains('Contato Remover').should('be.visible');
    cy.contains('Contato Remover')
      .parents()
      .contains('button', 'DELETAR')
      .first()
      .click();

    cy.contains('Contato Remover').should('not.exist');
  });
});
