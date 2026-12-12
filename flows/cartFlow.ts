import type { TopMenu } from '../components/TopMenu';
import type { CategoryPage } from '../pages/CategoryPage';
import type { ProductPage } from '../pages/ProductPage';

/** Finds the product through the top menu and adds it to the cart. */
export async function addProductToCart(
  topMenu: TopMenu,
  categoryPage: CategoryPage,
  productPage: ProductPage,
  product: { category: string; subcategory: string; name: string },
) {
  await topMenu.selectSubcategory(product.category, product.subcategory);
  await categoryPage.openProduct(product.name);
  await productPage.addToCart();
}
