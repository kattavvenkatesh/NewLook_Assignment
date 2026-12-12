import { test, expect } from '../fixtures/baseFixture';
import { completeCheckout } from '../flows/checkoutFlow';
import { createNewCustomer, registrationSuccessMessage } from '../test-data/customers';
import { product } from '../test-data/products';
import { cartCountry, billingAddress, paymentMethod, creditCard, orderSuccessMessage } from '../test-data/checkout';

test('new user can buy a desktop computer and see it in their orders', async ({
  homePage,
  header,
  registerPage,
  topMenu,
  categoryPage,
  productPage,
  flyoutCart,
  cartPage,
  checkoutPage,
  orderCompletedPage,
  accountNavigation,
  ordersPage,
  orderDetailsPage,
}) => {
  const customer = createNewCustomer();

  await homePage.goto();
  await header.openRegister();
  await registerPage.register(customer);
  await expect(registerPage.resultMessage).toHaveText(registrationSuccessMessage);
  await registerPage.continueAfterRegistration();

  await topMenu.selectSubcategory(product.category, product.subcategory);
  await categoryPage.openProduct(product.name);
  await productPage.addToCart();

  await flyoutCart.goToCart();
  await cartPage.selectCountry(cartCountry);
  await cartPage.acceptTermsOfService();
  await cartPage.checkout();

  await completeCheckout(checkoutPage, { billingAddress, paymentMethod, creditCard });

  await expect(orderCompletedPage.title).toHaveText(orderSuccessMessage);
  const orderNumber = await orderCompletedPage.getOrderNumber();
  await orderCompletedPage.continueShopping();

  await header.openAccount();
  await accountNavigation.open('Orders');
  await ordersPage.openOrderDetails(orderNumber);

  await expect(orderDetailsPage.productRow(product.name)).toBeVisible();
  await expect(orderDetailsPage.productQuantityCell(product.name)).toHaveText(`Quantity: ${product.quantity}`);
});
