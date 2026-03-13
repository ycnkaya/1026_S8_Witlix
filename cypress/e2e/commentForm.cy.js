describe("Comment Form testi", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/movie/1");
  });

  it("Sayfa yüklendiğinde yorumlar listeniyor.", () => {
    cy.get(".comment-item").should("have.length", 2);
  });
  it("Form boş bırakıldığında hata mesajı gösteriliyor.", () => {
    cy.get("button[type='submit']").click();

    cy.get("[data-cy='error']").should("have.length", 3);
    cy.contains("Lütfen adınızı girin.").should("be.visible");
    cy.contains("Lütfen yorumunuzu girin.").should("be.visible");
    cy.contains("Lütfen bir puan seçin.").should("be.visible");
  });

  it("Yorum metni en az 10 karakter olmalıdır.", () => {
    cy.get("input[name='name']").type("Test User");
    cy.get("textarea[name='comment']").type("Test");
    cy.get("select[name='rating']").select("5");
    cy.get("button[type='submit']").click();
    cy.contains("Yorumunuz en az 10 karakter olmalıdır.").should("be.visible");
  });

  it("Geçerli form gönderildiğinde yorum ekleniyor.", () => {
    cy.get("input[name='name']").type("Test User");
    cy.get("textarea[name='comment']").type("Bu bir test yorumudur.");
    cy.get("select[name='rating']").select("4");
    cy.get("button[type='submit']").click();

    cy.get(".comment-item").should("have.length", 3);
    cy.contains("Bu bir test yorumudur.").should("be.visible");

    cy.get(".comment-list").within(() => {
      cy.contains("Test User").should("be.visible");
      cy.contains("Bu bir test yorumudur.").should("be.visible");
      cy.contains("Puan: 4").should("be.visible");
    });
  });

  it("Farklı bir filme ait yorum listede var mı?", () => {
    cy.contains("Ayşe Demir").should("not.exist");
  });

  it("Yorum gönderildikten sonra form temizleniyor mu?", () => {
    cy.get("input[name='name']").type("Test User");
    cy.get("textarea[name='comment']").type("Bu bir test yorumudur.");
    cy.get("select[name='rating']").select("4");
    cy.get("button[type='submit']").click();

    cy.get("input[name='name']").should("have.value", "");
    cy.get("textarea[name='comment']").should("have.value", "");
    cy.get("select[name='rating']").should("have.value", "0");
  });
  it("Sadece boşluk karakterleri girildiğinde hata mesajı gösteriliyor.", () => {
    cy.get("input[name='name']").type("   ");
    cy.get("textarea[name='comment']").type("          ");
    cy.get("select[name='rating']").select("0");
    cy.get("button[type='submit']").click();

    cy.contains("Lütfen adınızı girin.").should("be.visible");
    cy.contains("Lütfen yorumunuzu girin.").should("be.visible");
    cy.contains("Lütfen bir puan seçin.").should("be.visible");
  });
});
