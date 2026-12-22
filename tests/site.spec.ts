import { test, expect } from "@playwright/test";
const whatsapp = "https://wa.me/5511992969736?text=";

test("estrutura, prévia sem indexação e layout responsivo", async ({page}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", {level:1})).toContainText("Sua coluna cuidada");
  for (const id of ["quem-sou","o-que-faco","atendimento","agendamento","contato"]) await expect(page.locator("#" + id)).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const sizes = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
  expect(sizes.content).toBeLessThanOrEqual(sizes.viewport);
});
test("modalidade selecionada e texto de agendamento", async ({page}) => {
  await page.goto("/");
  await page.locator("fieldset").getByText("Em domicílio", {exact:true}).click();
  await expect(page.getByRole("radio", {name:"Em domicílio"})).toBeChecked();
  const send = page.getByRole("link", {name:"Enviar mensagem", exact:true});
  const homeMessage = "Olá, Thaís! Gostaria de saber mais sobre o atendimento em domicílio e consultar os horários disponíveis.";
  await expect(page.getByText(homeMessage)).toBeVisible();
  await expect(send).toHaveAttribute("href", whatsapp + encodeURIComponent(homeMessage));
  await expect(page.getByRole("link", {name:"Consultar disponibilidade em domicílio"})).toHaveAttribute("href", whatsapp + encodeURIComponent(homeMessage));
  await page.locator("fieldset").getByText("No consultório", {exact:true}).click();
  await expect(page.getByRole("radio", {name:"No consultório"})).toBeChecked();
  const officeMessage = "Olá, Thaís! Gostaria de saber mais sobre o atendimento no consultório e consultar os horários disponíveis.";
  await expect(page.getByText(officeMessage)).toBeVisible();
  await expect(send).toHaveAttribute("href", whatsapp + encodeURIComponent(officeMessage));
  await expect(page.getByRole("link", {name:"Consultar disponibilidade no consultório"})).toHaveAttribute("href", whatsapp + encodeURIComponent(officeMessage));
  await expect(send).toBeVisible();
});
test("menu móvel navega e fecha", async ({page, isMobile}) => {
  test.skip(!isMobile, "Somente mobile");
  await page.goto("/");
  await page.getByRole("button",{name:"Abrir menu"}).click();
  await page.getByRole("navigation",{name:"Navegação móvel"}).getByRole("link",{name:"Quem eu sou"}).click();
  await expect(page).toHaveURL(/#quem-sou$/);
  await expect(page.getByRole("button",{name:"Abrir menu"})).toBeVisible();
});

test("fotos, acompanhamento, dúvidas e contatos", async ({page}) => {
  await page.goto("/");
  for (const id of ["inicio", "o-que-faco", "quem-sou"]) {
    const photo = page.locator("#" + id + " img").first();
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  await page.getByRole("link", {name:/Como funciona o acompanhamento/}).click();
  await expect(page).toHaveURL(/#o-que-faco$/);
  await expect(page.locator("#duvidas details")).toHaveCount(6);
  await page.getByText("Preciso levar exames?").click();
  await expect(page.getByText(/Se você já tiver exames/)).toBeVisible();
  await expect(page.locator("#contato a[href*='instagram.com']")).toHaveCount(2);
  await expect(page.locator("#quem-sou")).not.toContainText("@pauloethaisgafieira");
  await expect(page.getByRole("link", {name:/Quero agendar/})).toHaveAttribute("href",
    whatsapp + encodeURIComponent("Olá, Thaís! Quero agendar minha primeira sessão. Quais horários estão disponíveis?"));
});
