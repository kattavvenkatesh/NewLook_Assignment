import type { AccountNavigation } from '../components/AccountNavigation';
import type { Header } from '../components/Header';
import type { OrderCompletedPage } from '../pages/OrderCompletedPage';
import type { OrdersPage } from '../pages/OrdersPage';

/** From the order completed page, continues and opens the same order in My account → Orders. */
export async function openCompletedOrderInAccount(
  orderCompletedPage: OrderCompletedPage,
  header: Header,
  accountNavigation: AccountNavigation,
  ordersPage: OrdersPage,
) {
  const orderNumber = await orderCompletedPage.getOrderNumber();
  await orderCompletedPage.continueShopping();

  await header.openAccount();
  await accountNavigation.open('Orders');
  await ordersPage.openOrderDetails(orderNumber);
}
