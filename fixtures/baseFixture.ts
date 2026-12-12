import { test as base } from '@playwright/test';

import { accountNavigation } from '../components/AccountNavigation';
import { barNotification } from '../components/BarNotification';
import { flyoutCart } from '../components/FlyoutCart';
import { header } from '../components/Header';
import { topMenu } from '../components/TopMenu';
import { cartPage } from '../pages/CartPage';
import { categoryPage } from '../pages/CategoryPage';
import { checkoutPage } from '../pages/CheckoutPage';
import { homePage } from '../pages/HomePage';
import { orderCompletedPage } from '../pages/OrderCompletedPage';
import { orderDetailsPage } from '../pages/OrderDetailsPage';
import { ordersPage } from '../pages/OrdersPage';
import { productPage } from '../pages/ProductPage';
import { registerPage } from '../pages/RegisterPage';

type Components = {
  header: ReturnType<typeof header>;
  topMenu: ReturnType<typeof topMenu>;
  flyoutCart: ReturnType<typeof flyoutCart>;
  barNotification: ReturnType<typeof barNotification>;
  accountNavigation: ReturnType<typeof accountNavigation>;
};

type Pages = {
  homePage: ReturnType<typeof homePage>;
  registerPage: ReturnType<typeof registerPage>;
  categoryPage: ReturnType<typeof categoryPage>;
  productPage: ReturnType<typeof productPage>;
  cartPage: ReturnType<typeof cartPage>;
  checkoutPage: ReturnType<typeof checkoutPage>;
  orderCompletedPage: ReturnType<typeof orderCompletedPage>;
  ordersPage: ReturnType<typeof ordersPage>;
  orderDetailsPage: ReturnType<typeof orderDetailsPage>;
};

/** Custom `test` for all specs: request any page or component by name, e.g. `async ({ homePage, header }) => {}`. */
export const test = base.extend<Components & Pages>({
  // Components (shared UI)
  header: async ({ page }, use) => {
    await use(header(page));
  },
  topMenu: async ({ page }, use) => {
    await use(topMenu(page));
  },
  flyoutCart: async ({ page }, use) => {
    await use(flyoutCart(page));
  },
  barNotification: async ({ page }, use) => {
    await use(barNotification(page));
  },
  accountNavigation: async ({ page }, use) => {
    await use(accountNavigation(page));
  },

  // Pages
  homePage: async ({ page }, use) => {
    await use(homePage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(registerPage(page));
  },
  categoryPage: async ({ page }, use) => {
    await use(categoryPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(productPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(cartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(checkoutPage(page));
  },
  orderCompletedPage: async ({ page }, use) => {
    await use(orderCompletedPage(page));
  },
  ordersPage: async ({ page }, use) => {
    await use(ordersPage(page));
  },
  orderDetailsPage: async ({ page }, use) => {
    await use(orderDetailsPage(page));
  },
});

export { expect } from '@playwright/test';
