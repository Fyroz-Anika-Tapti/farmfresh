import { createWebHistory, createRouter } from 'vue-router'

const DashboardPage = {
  template: '<div></div>'
}

const ProfilePage = {
  template: '<div></div>'
}

const createPlaceholderPage = (title, breadcrumbParent = '') => ({
  template: '<div></div>',
  meta: {
    title,
    breadcrumbParent
  }
})

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardPage,
    meta: { title: 'Dashboard' }
  },
  {
    path: '/profile',
    name: 'profile',
    component: ProfilePage,
    meta: { title: 'Profile' }
  },
  { path: '/animals', name: 'animals', component: createPlaceholderPage('Animals (Livestock)', 'Cattle'), meta: { title: 'Animals (Livestock)', breadcrumbParent: 'Cattle' } },
  { path: '/animal-expenses', name: 'animal-expenses', component: createPlaceholderPage('Animal Expenses', 'Cattle'), meta: { title: 'Animal Expenses', breadcrumbParent: 'Cattle' } },
  { path: '/animal-sales', name: 'animal-sales', component: createPlaceholderPage('Animal Sales', 'Cattle'), meta: { title: 'Animal Sales', breadcrumbParent: 'Cattle' } },
  { path: '/poultry-batches', name: 'poultry-batches', component: createPlaceholderPage('Poultry Batches', 'Poultry'), meta: { title: 'Poultry Batches', breadcrumbParent: 'Poultry' } },
  { path: '/poultry-prices', name: 'poultry-prices', component: createPlaceholderPage('Daily Prices', 'Poultry'), meta: { title: 'Daily Prices', breadcrumbParent: 'Poultry' } },
  { path: '/poultry-sales', name: 'poultry-sales', component: createPlaceholderPage('Poultry Sales', 'Poultry'), meta: { title: 'Poultry Sales', breadcrumbParent: 'Poultry' } },
  { path: '/egg-productions', name: 'egg-productions', component: createPlaceholderPage('Egg Production', 'Poultry'), meta: { title: 'Egg Production', breadcrumbParent: 'Poultry' } },
  { path: '/egg-prices', name: 'egg-prices', component: createPlaceholderPage('Egg Prices', 'Poultry'), meta: { title: 'Egg Prices', breadcrumbParent: 'Poultry' } },
  { path: '/egg-sales', name: 'egg-sales', component: createPlaceholderPage('Egg Sales', 'Poultry'), meta: { title: 'Egg Sales', breadcrumbParent: 'Poultry' } },
  { path: '/milk-productions', name: 'milk-productions', component: createPlaceholderPage('Milk Production', 'Milk'), meta: { title: 'Milk Production', breadcrumbParent: 'Milk' } },
  { path: '/milk-processings', name: 'milk-processings', component: createPlaceholderPage('Milk Processing', 'Milk'), meta: { title: 'Milk Processing', breadcrumbParent: 'Milk' } },
  { path: '/inventory-items', name: 'inventory-items', component: createPlaceholderPage('Items', 'Inventory'), meta: { title: 'Items', breadcrumbParent: 'Inventory' } },
  { path: '/stock-movements', name: 'stock-movements', component: createPlaceholderPage('Stock Movements', 'Inventory'), meta: { title: 'Stock Movements', breadcrumbParent: 'Inventory' } },
  { path: '/suppliers', name: 'suppliers', component: createPlaceholderPage('Suppliers', 'Procurement'), meta: { title: 'Suppliers', breadcrumbParent: 'Procurement' } },
  { path: '/purchase-orders', name: 'purchase-orders', component: createPlaceholderPage('Purchase Orders', 'Procurement'), meta: { title: 'Purchase Orders', breadcrumbParent: 'Procurement' } },
  { path: '/customers', name: 'customers', component: createPlaceholderPage('Customers', 'Sales'), meta: { title: 'Customers', breadcrumbParent: 'Sales' } },
  { path: '/products', name: 'products', component: createPlaceholderPage('Products', 'Sales'), meta: { title: 'Products', breadcrumbParent: 'Sales' } },
  { path: '/sales-invoices', name: 'sales-invoices', component: createPlaceholderPage('Sales Invoices', 'Sales'), meta: { title: 'Sales Invoices', breadcrumbParent: 'Sales' } },
  { path: '/farms', name: 'farms', component: createPlaceholderPage('Farms', 'System Admin'), meta: { title: 'Farms', breadcrumbParent: 'System Admin' } },
  { path: '/sections', name: 'sections', component: createPlaceholderPage('Sections', 'System Admin'), meta: { title: 'Sections', breadcrumbParent: 'System Admin' } },
  { path: '/cost-centres', name: 'cost-centres', component: createPlaceholderPage('Cost Centres', 'System Admin'), meta: { title: 'Cost Centres', breadcrumbParent: 'System Admin' } },
  { path: '/shed-leases', name: 'shed-leases', component: createPlaceholderPage('Shed Lease', 'System Admin'), meta: { title: 'Shed Lease', breadcrumbParent: 'System Admin' } },
  { path: '/users', name: 'users', component: createPlaceholderPage('Users', 'System Admin'), meta: { title: 'Users', breadcrumbParent: 'System Admin' } },
  { path: '/roles', name: 'roles', component: createPlaceholderPage('Roles & Permissions', 'System Admin'), meta: { title: 'Roles & Permissions', breadcrumbParent: 'System Admin' } },
  { path: '/fixed-assets', name: 'fixed-assets', component: createPlaceholderPage('Fixed Assets', 'System Admin'), meta: { title: 'Fixed Assets', breadcrumbParent: 'System Admin' } }
]

export default createRouter({
  history: createWebHistory(),
  routes
})