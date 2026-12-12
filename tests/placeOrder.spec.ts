import { test, expect } from '../fixtures/baseFixture';
import { addProductToCart } from '../flows/cartFlow';
import { openCompletedOrderInAccount } from '../flows/orderFlow';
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

  await addProductToCart(topMenu, categoryPage, productPage, product);
  await flyoutCart.goToCart();
  await cartPage.checkout(cartCountry);
  await checkoutPage.completeCheckout({ billingAddress, paymentMethod, creditCard });
  await expect(orderCompletedPage.title).toHaveText(orderSuccessMessage);

  await openCompletedOrderInAccount(orderCompletedPage, header, accountNavigation, ordersPage);
  await expect(orderDetailsPage.productRow(product.name)).toBeVisible();
  await expect(orderDetailsPage.productQuantityCell(product.name)).toHaveText(`Quantity: ${product.quantity}`);
});
