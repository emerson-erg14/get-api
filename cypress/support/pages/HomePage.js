//**********Mapeamento de elementos**********
const el = {
    tituloHomeText: '.container > .title',
    termosHomeText: '.container',
  }

//**********Ações**********
class HomePage {

  validarTituloHome(){
    cy.get(el.tituloHomeText).should('be.visible')
  }
  validarTermosHome(){
    cy.get(el.termosHomeText).should('be.visible')
  }

}

export default new HomePage();